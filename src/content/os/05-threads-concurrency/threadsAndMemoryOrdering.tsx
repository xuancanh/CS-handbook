import type { Topic } from '@/types/content';
import { Callout } from '@/components/Callout';
import { CheckQuestion, Derivation, Fragment, MathFormula, StateTrace } from '@/primitives';

function ProcessVsThreadSvg() {
  return (
    <svg
      viewBox="0 0 820 250"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 820, margin: '0 auto' }}
      role="img"
      aria-label="Two threads inside one process sharing virtual address space, heap, and file descriptors while keeping private stacks, registers, and thread-local variables"
    >
      {/* Outer Process Box */}
      <rect x="14" y="14" width="792" height="222" rx="12" fill="var(--bg-subtle)" stroke="var(--border-strong)" strokeWidth="1.5" />
      <text x="32" y="36" fontSize="12.5" fontWeight="700" fill="var(--text)">
        One Process (PID / TGID = 4200 · Shared mm_struct &amp; CR3 Page Tables)
      </text>

      {/* Shared Resources Column */}
      <rect x="28" y="50" width="256" height="170" rx="8" fill="var(--ok-soft)" stroke="var(--ok-border)" strokeWidth="1.5" />
      <text x="156" y="72" textAnchor="middle" fontSize="12" fontWeight="700" fill="var(--ok)">
        Shared Across All Threads
      </text>
      <rect x="42" y="84" width="228" height="28" rx="5" fill="var(--bg-elevated)" stroke="var(--border)" />
      <text x="156" y="102" textAnchor="middle" fontSize="9.5" fontFamily="var(--font-mono)" fill="var(--text)">
        Code (.text) &amp; Globals (.data/.bss)
      </text>
      <rect x="42" y="118" width="228" height="28" rx="5" fill="var(--bg-elevated)" stroke="var(--border)" />
      <text x="156" y="136" textAnchor="middle" fontSize="9.5" fontFamily="var(--font-mono)" fill="var(--text)">
        Heap &amp; mmap() Regions (mm_struct)
      </text>
      <rect x="42" y="152" width="228" height="28" rx="5" fill="var(--bg-elevated)" stroke="var(--border)" />
      <text x="156" y="170" textAnchor="middle" fontSize="9.5" fontFamily="var(--font-mono)" fill="var(--text)">
        Open FD Table (files_struct)
      </text>
      <rect x="42" y="186" width="228" height="24" rx="5" fill="var(--bg-elevated)" stroke="var(--border)" />
      <text x="156" y="202" textAnchor="middle" fontSize="9.5" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        Signal Handlers · UID/GID · CWD
      </text>

      {/* Thread 1 */}
      <rect x="300" y="50" width="238" height="170" rx="8" fill="var(--accent-soft)" stroke="var(--accent-border)" strokeWidth="1.5" />
      <text x="419" y="72" textAnchor="middle" fontSize="12" fontWeight="700" fill="var(--accent)">
        Thread 1 (TID = 4200)
      </text>
      <rect x="314" y="84" width="210" height="28" rx="5" fill="var(--bg-elevated)" stroke="var(--border)" />
      <text x="419" y="102" textAnchor="middle" fontSize="9.8" fontFamily="var(--font-mono)" fill="var(--text)">
        Private Regs (RIP, RSP, GPRs)
      </text>
      <rect x="314" y="118" width="210" height="28" rx="5" fill="var(--bg-elevated)" stroke="var(--border)" />
      <text x="419" y="136" textAnchor="middle" fontSize="9.8" fontFamily="var(--font-mono)" fill="var(--text)">
        Private User &amp; Kernel Stack
      </text>
      <rect x="314" y="152" width="210" height="28" rx="5" fill="var(--bg-elevated)" stroke="var(--border)" />
      <text x="419" y="170" textAnchor="middle" fontSize="9.8" fontFamily="var(--font-mono)" fill="var(--text)">
        Private TLS Vars (errno)
      </text>
      <rect x="314" y="186" width="210" height="24" rx="5" fill="var(--bg-elevated)" stroke="var(--border)" />
      <text x="419" y="202" textAnchor="middle" fontSize="9.5" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        Own task_struct · Signal Mask
      </text>

      {/* Thread 2 */}
      <rect x="554" y="50" width="238" height="170" rx="8" fill="var(--purple-soft)" stroke="var(--purple-border)" strokeWidth="1.5" />
      <text x="673" y="72" textAnchor="middle" fontSize="12" fontWeight="700" fill="var(--purple)">
        Thread 2 (TID = 4201)
      </text>
      <rect x="568" y="84" width="210" height="28" rx="5" fill="var(--bg-elevated)" stroke="var(--border)" />
      <text x="673" y="102" textAnchor="middle" fontSize="9.8" fontFamily="var(--font-mono)" fill="var(--text)">
        Private Regs (RIP, RSP, GPRs)
      </text>
      <rect x="568" y="118" width="210" height="28" rx="5" fill="var(--bg-elevated)" stroke="var(--border)" />
      <text x="673" y="136" textAnchor="middle" fontSize="9.8" fontFamily="var(--font-mono)" fill="var(--text)">
        Private User &amp; Kernel Stack
      </text>
      <rect x="568" y="152" width="210" height="28" rx="5" fill="var(--bg-elevated)" stroke="var(--border)" />
      <text x="673" y="170" textAnchor="middle" fontSize="9.8" fontFamily="var(--font-mono)" fill="var(--text)">
        Private TLS Vars (errno)
      </text>
      <rect x="568" y="186" width="210" height="24" rx="5" fill="var(--bg-elevated)" stroke="var(--border)" />
      <text x="673" y="202" textAnchor="middle" fontSize="9.5" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        Own task_struct · Signal Mask
      </text>
    </svg>
  );
}

function CriticalSectionRaceSvg() {
  return (
    <svg
      viewBox="0 0 820 250"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 820, margin: '0 auto' }}
      role="img"
      aria-label="Interleaved execution of Thread A and Thread B running balance = balance + 1 showing LOAD, ADD, STORE losing one update so final balance is 101 instead of 102"
    >
      {/* Header banner */}
      <rect x="14" y="10" width="792" height="32" rx="7" fill="var(--bg-subtle)" stroke="var(--border-strong)" />
      <text x="410" y="30" textAnchor="middle" fontSize="11.5" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
        Shared Memory: balance = 100   |   Both threads run: balance = balance + 1   |   Expected: 102
      </text>

      {/* Column headers */}
      <text x="58" y="62" textAnchor="middle" fontSize="10.5" fontWeight="700" fill="var(--text-muted)">Time</text>
      <text x="235" y="62" textAnchor="middle" fontSize="11.5" fontWeight="700" fill="var(--accent)">Thread A (Core 0)</text>
      <text x="505" y="62" textAnchor="middle" fontSize="11.5" fontWeight="700" fill="var(--purple)">Thread B (Core 1)</text>
      <text x="720" y="62" textAnchor="middle" fontSize="11" fontWeight="700" fill="var(--text)">RAM [balance]</text>

      {/* Row t1 */}
      <text x="58" y="92" textAnchor="middle" fontSize="10.5" fontFamily="var(--font-mono)" fill="var(--text-muted)">t1</text>
      <rect x="108" y="72" width="254" height="28" rx="6" fill="var(--accent-soft)" stroke="var(--accent-border)" />
      <text x="235" y="90" textAnchor="middle" fontSize="10.5" fontFamily="var(--font-mono)" fill="var(--text)">
        LOAD rA ← [balance]  (rA = 100)
      </text>
      <rect x="652" y="72" width="136" height="28" rx="6" fill="var(--bg-elevated)" stroke="var(--border)" />
      <text x="720" y="90" textAnchor="middle" fontSize="10.5" fontFamily="var(--font-mono)" fill="var(--text)">100</text>

      {/* Row t2 */}
      <text x="58" y="128" textAnchor="middle" fontSize="10.5" fontFamily="var(--font-mono)" fill="var(--text-muted)">t2</text>
      <rect x="378" y="108" width="254" height="28" rx="6" fill="var(--purple-soft)" stroke="var(--purple-border)" />
      <text x="505" y="126" textAnchor="middle" fontSize="10.5" fontFamily="var(--font-mono)" fill="var(--text)">
        LOAD rB ← [balance]  (rB = 100!)
      </text>
      <rect x="652" y="108" width="136" height="28" rx="6" fill="var(--bg-elevated)" stroke="var(--border)" />
      <text x="720" y="126" textAnchor="middle" fontSize="10.5" fontFamily="var(--font-mono)" fill="var(--text)">100</text>

      {/* Row t3 */}
      <text x="58" y="164" textAnchor="middle" fontSize="10.5" fontFamily="var(--font-mono)" fill="var(--text-muted)">t3</text>
      <rect x="108" y="144" width="254" height="28" rx="6" fill="var(--accent-soft)" stroke="var(--accent-border)" />
      <text x="235" y="162" textAnchor="middle" fontSize="10.5" fontFamily="var(--font-mono)" fill="var(--text)">
        ADD  rA ← rA + 1     (rA = 101)
      </text>
      <rect x="378" y="144" width="254" height="28" rx="6" fill="var(--purple-soft)" stroke="var(--purple-border)" />
      <text x="505" y="162" textAnchor="middle" fontSize="10.5" fontFamily="var(--font-mono)" fill="var(--text)">
        ADD  rB ← rB + 1     (rB = 101)
      </text>
      <rect x="652" y="144" width="136" height="28" rx="6" fill="var(--bg-elevated)" stroke="var(--border)" />
      <text x="720" y="162" textAnchor="middle" fontSize="10.5" fontFamily="var(--font-mono)" fill="var(--text)">100</text>

      {/* Row t4 */}
      <text x="58" y="200" textAnchor="middle" fontSize="10.5" fontFamily="var(--font-mono)" fill="var(--text-muted)">t4</text>
      <rect x="108" y="180" width="254" height="28" rx="6" fill="var(--accent-soft)" stroke="var(--accent-border)" />
      <text x="235" y="198" textAnchor="middle" fontSize="10.5" fontFamily="var(--font-mono)" fill="var(--text)">
        STORE [balance] ← 101
      </text>
      <rect x="652" y="180" width="136" height="28" rx="6" fill="var(--warn-soft)" stroke="var(--warn)" />
      <text x="720" y="198" textAnchor="middle" fontSize="10.5" fontFamily="var(--font-mono)" fill="var(--warn)">101</text>

      {/* Row t5 */}
      <text x="58" y="234" textAnchor="middle" fontSize="10.5" fontFamily="var(--font-mono)" fill="var(--danger)">t5</text>
      <rect x="378" y="214" width="254" height="28" rx="6" fill="var(--danger-soft)" stroke="var(--danger-border)" strokeWidth="1.5" />
      <text x="505" y="232" textAnchor="middle" fontSize="10.5" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--danger)">
        STORE [balance] ← 101 (OVERWRITES!)
      </text>
      <rect x="652" y="214" width="136" height="28" rx="6" fill="var(--danger-soft)" stroke="var(--danger)" strokeWidth="1.5" />
      <text x="720" y="232" textAnchor="middle" fontSize="10.5" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--danger)">101 ≠ 102!</text>
    </svg>
  );
}

function MesiFalseSharingSvg() {
  return (
    <svg
      viewBox="0 0 820 220"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 820, margin: '0 auto' }}
      role="img"
      aria-label="MESI cache coherence Read-For-Ownership invalidation between Core 0 and Core 1, alongside False Sharing of two adjacent counters on one 64-byte cache line"
    >
      <defs>
        <marker id="mesiArrowDanger" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--danger)" />
        </marker>
        <marker id="mesiArrowOk" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--ok)" />
        </marker>
      </defs>

      {/* Left Panel: MESI & RFO */}
      <rect x="12" y="10" width="404" height="200" rx="10" fill="var(--bg-subtle)" stroke="var(--border-strong)" strokeWidth="1.5" />
      <text x="214" y="31" textAnchor="middle" fontSize="11.5" fontWeight="700" fill="var(--text)">
        MESI Coherence: Write Requires Exclusive Ownership (RFO)
      </text>

      {/* Core 0 & Core 1 */}
      <rect x="28" y="44" width="154" height="62" rx="7" fill="var(--accent-soft)" stroke="var(--accent-border)" strokeWidth="1.4" />
      <text x="105" y="63" textAnchor="middle" fontSize="10.5" fontWeight="700" fill="var(--accent)">Core 0 L1d (Writer)</text>
      <text x="105" y="79" textAnchor="middle" fontSize="9.5" fontFamily="var(--font-mono)" fill="var(--text)">Line X: S → M (Modified)</text>
      <text x="105" y="95" textAnchor="middle" fontSize="9" fill="var(--text-muted)">Dirty copy; exclusive right</text>

      <rect x="246" y="44" width="154" height="62" rx="7" fill="var(--danger-soft)" stroke="var(--danger-border)" strokeWidth="1.4" />
      <text x="323" y="63" textAnchor="middle" fontSize="10.5" fontWeight="700" fill="var(--danger)">Core 1 L1d (Peer)</text>
      <text x="323" y="79" textAnchor="middle" fontSize="9.5" fontFamily="var(--font-mono)" fill="var(--text)">Line X: S → I (Invalid!)</text>
      <text x="323" y="95" textAnchor="middle" fontSize="9" fill="var(--text-muted)">Next access = L1 miss!</text>

      {/* RFO Arrow */}
      <line x1="182" y1="68" x2="244" y2="68" stroke="var(--danger)" strokeWidth="2.2" markerEnd="url(#mesiArrowDanger)" />
      <text x="213" y="60" textAnchor="middle" fontSize="9" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--danger)">RFO Inval</text>
      <line x1="246" y1="88" x2="184" y2="88" stroke="var(--ok)" strokeWidth="1.8" strokeDasharray="4 2" markerEnd="url(#mesiArrowOk)" />
      <text x="215" y="100" textAnchor="middle" fontSize="8.8" fontFamily="var(--font-mono)" fill="var(--ok)">ACK</text>

      {/* 4 MESI state chips */}
      {[
        { x: 26, code: 'M', name: 'Modified', desc: 'Dirty, 1 core', color: 'var(--danger)' },
        { x: 122, code: 'E', name: 'Exclusive', desc: 'Clean, 1 core', color: 'var(--ok)' },
        { x: 218, code: 'S', name: 'Shared', desc: 'Clean, N cores', color: 'var(--accent)' },
        { x: 314, code: 'I', name: 'Invalid', desc: 'Stale / miss', color: 'var(--text-muted)' },
      ].map((s) => (
        <g key={s.code}>
          <rect x={s.x} y="122" width="88" height="74" rx="6" fill="var(--bg-elevated)" stroke="var(--border)" />
          <text x={s.x + 44} y="143" textAnchor="middle" fontSize="13" fontWeight="800" fontFamily="var(--font-mono)" fill={s.color}>{s.code}</text>
          <text x={s.x + 44} y="160" textAnchor="middle" fontSize="9.8" fontWeight="700" fill="var(--text)">{s.name}</text>
          <text x={s.x + 44} y="177" textAnchor="middle" fontSize="8.8" fill="var(--text-muted)">{s.desc}</text>
        </g>
      ))}

      {/* Right Panel: False Sharing */}
      <rect x="430" y="10" width="378" height="200" rx="10" fill="var(--bg-subtle)" stroke="var(--border-strong)" strokeWidth="1.5" />
      <text x="619" y="31" textAnchor="middle" fontSize="11.5" fontWeight="700" fill="var(--warn)">
        False Sharing: Two Independent Vars on ONE 64B Line
      </text>

      {/* Bad 64-byte cache line */}
      <text x="448" y="54" fontSize="9.5" fontWeight="700" fill="var(--danger)">BAD: Adjacent in struct (same 64-byte cache line)</text>
      <rect x="448" y="62" width="342" height="38" rx="6" fill="var(--danger-soft)" stroke="var(--danger-border)" strokeWidth="1.5" />
      <rect x="454" y="68" width="106" height="26" rx="4" fill="var(--bg-elevated)" stroke="var(--accent)" />
      <text x="507" y="85" textAnchor="middle" fontSize="9.3" fontFamily="var(--font-mono)" fill="var(--accent)">c0_cnt (0..7B)</text>
      <rect x="566" y="68" width="106" height="26" rx="4" fill="var(--bg-elevated)" stroke="var(--purple)" />
      <text x="619" y="85" textAnchor="middle" fontSize="9.3" fontFamily="var(--font-mono)" fill="var(--purple)">c1_cnt (8..15B)</text>
      <text x="730" y="85" textAnchor="middle" fontSize="9" fontFamily="var(--font-mono)" fill="var(--text-muted)">...bytes 16..63</text>
      <text x="619" y="114" textAnchor="middle" fontSize="9.2" fill="var(--danger)">
        Core 0 writes c0_cnt → invalidates Core 1’s c1_cnt (ping-pong!)
      </text>

      {/* Good padded cache lines */}
      <text x="448" y="140" fontSize="9.5" fontWeight="700" fill="var(--ok)">FIX: alignas(64) / ____cacheline_aligned_in_smp</text>
      <rect x="448" y="148" width="164" height="36" rx="6" fill="var(--ok-soft)" stroke="var(--ok-border)" strokeWidth="1.4" />
      <text x="530" y="164" textAnchor="middle" fontSize="9.5" fontFamily="var(--font-mono)" fill="var(--text)">Line 0: c0_cnt</text>
      <text x="530" y="177" textAnchor="middle" fontSize="8.5" fill="var(--ok)">Stays M in Core 0 L1</text>

      <rect x="626" y="148" width="164" height="36" rx="6" fill="var(--ok-soft)" stroke="var(--ok-border)" strokeWidth="1.4" />
      <text x="708" y="164" textAnchor="middle" fontSize="9.5" fontFamily="var(--font-mono)" fill="var(--text)">Line 1: c1_cnt</text>
      <text x="708" y="177" textAnchor="middle" fontSize="8.5" fill="var(--ok)">Stays M in Core 1 L1</text>
      <text x="619" y="201" textAnchor="middle" fontSize="9.2" fill="var(--ok)">
        Zero cross-core RFOs → 10×–30× higher multi-core throughput!
      </text>
    </svg>
  );
}

function StoreBufferSvg() {
  return (
    <svg
      viewBox="0 0 820 225"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 820, margin: '0 auto' }}
      role="img"
      aria-label="Two CPU cores with private FIFO store buffers sitting between execution pipelines and coherent MESI L1/L2/L3 caches"
    >
      {/* Core 0 */}
      <rect x="16" y="14" width="348" height="122" rx="10" fill="var(--bg-subtle)" stroke="var(--border-strong)" strokeWidth="1.5" />
      <text x="190" y="35" textAnchor="middle" fontSize="12" fontWeight="700" fill="var(--accent)">
        Core 0 (Out-of-Order Execution Engine)
      </text>
      <rect x="32" y="46" width="144" height="44" rx="6" fill="var(--warn-soft)" stroke="var(--warn)" />
      <text x="104" y="65" textAnchor="middle" fontSize="10.5" fontWeight="700" fill="var(--warn)">
        FIFO Store Buffer
      </text>
      <text x="104" y="81" textAnchor="middle" fontSize="9.5" fontFamily="var(--font-mono)" fill="var(--text)">
        [ x ← 1 ] (unflushed)
      </text>
      <rect x="192" y="46" width="156" height="44" rx="6" fill="var(--accent-soft)" stroke="var(--accent-border)" />
      <text x="270" y="65" textAnchor="middle" fontSize="10.5" fontWeight="700" fill="var(--accent)">
        Load Unit
      </text>
      <text x="270" y="81" textAnchor="middle" fontSize="9.5" fontFamily="var(--font-mono)" fill="var(--text)">
        r1 = load(y) → 0!
      </text>
      <text x="190" y="122" textAnchor="middle" fontSize="9.3" fill="var(--text-muted)">
        Private L1d (MESI) · Load of y ≠ x bypasses Store Buffer
      </text>

      {/* Core 1 */}
      <rect x="456" y="14" width="348" height="122" rx="10" fill="var(--bg-subtle)" stroke="var(--border-strong)" strokeWidth="1.5" />
      <text x="630" y="35" textAnchor="middle" fontSize="12" fontWeight="700" fill="var(--teal)">
        Core 1 (Out-of-Order Execution Engine)
      </text>
      <rect x="472" y="46" width="144" height="44" rx="6" fill="var(--warn-soft)" stroke="var(--warn)" />
      <text x="544" y="65" textAnchor="middle" fontSize="10.5" fontWeight="700" fill="var(--warn)">
        FIFO Store Buffer
      </text>
      <text x="544" y="81" textAnchor="middle" fontSize="9.5" fontFamily="var(--font-mono)" fill="var(--text)">
        [ y ← 1 ] (unflushed)
      </text>
      <rect x="632" y="46" width="156" height="44" rx="6" fill="var(--teal-soft)" stroke="var(--teal-border)" />
      <text x="710" y="65" textAnchor="middle" fontSize="10.5" fontWeight="700" fill="var(--teal)">
        Load Unit
      </text>
      <text x="710" y="81" textAnchor="middle" fontSize="9.5" fontFamily="var(--font-mono)" fill="var(--text)">
        r2 = load(x) → 0!
      </text>
      <text x="630" y="122" textAnchor="middle" fontSize="9.3" fill="var(--text-muted)">
        Private L1d (MESI) · Load of x ≠ y bypasses Store Buffer
      </text>

      {/* Interconnect arrows */}
      <line x1="190" y1="136" x2="190" y2="164" stroke="var(--border-strong)" strokeWidth="2" />
      <line x1="630" y1="136" x2="630" y2="164" stroke="var(--border-strong)" strokeWidth="2" />

      {/* Coherent L3 / Memory */}
      <rect x="90" y="164" width="640" height="48" rx="8" fill="var(--purple-soft)" stroke="var(--purple)" strokeWidth="1.5" />
      <text x="410" y="185" textAnchor="middle" fontSize="12" fontWeight="700" fill="var(--purple)">
        Coherent Shared L3 Cache &amp; DRAM Interconnect (MESI / AMD MOESI)
      </text>
      <text x="410" y="202" textAnchor="middle" fontSize="10.5" fontFamily="var(--font-mono)" fill="var(--text)">
        x = 0, y = 0  (Both buffered stores invisible to remote core until drained!)
      </text>
    </svg>
  );
}

export const threadsAndMemoryOrderingTopic: Topic = {
  id: 'threads-and-memory-ordering',
  number: '5.1',
  title: 'Threads, Atomics & Hardware Memory Ordering',
  summary:
    'From OS thread architecture (1:1 NPTL vs. M:N Go runtime, TLS %fs & per-CPU %gs) down to hardware atomic RMWs, CPU store buffers, x86-TSO vs. ARM64/RISC-V weak memory models, and compiler barriers.',
  status: 'ready',
  sections: [
    {
      id: 'threads-models-and-tls',
      number: '5.1.1',
      title: 'Process vs. Thread, Critical Sections, 1:1 vs. M:N Models & TLS/Per-CPU',
      depth: 'concept',
      summary:
        'Why threads share an address space while keeping private execution contexts, the foundational theory of critical sections, race conditions, and mutual exclusion, how Linux NPTL compares to Go’s M:N scheduler, and how hardware segment registers give O(1) lockless TLS/per-CPU state.',
      prerequisites: ['Chapter 2 (Processes & Execution)', 'Chapter 3 (CPU Scheduling)', 'Chapter 4 (Virtual Memory)'],
      terms: ['thread', 'clone()', 'NPTL', '1:1 threading', 'M:N threading', 'G-M-P', 'critical section', 'race condition', 'atomicity', 'mutual exclusion', 'progress', 'bounded waiting', 'TLS', '%fs', '%gs', 'SWAPGS', 'per-CPU data'],
      slides: [
        {
          id: 'process-vs-thread-anatomy',
          title: 'Process vs. Thread: Shared Address Space, Private Execution Context',
          subtitle: 'A process is a resource container (Chapter 4 VM + FDs); a thread is a schedulable unit of CPU execution inside that container.',
          tag: 'Mental Model',
          takeaway: 'Switching between sibling threads skips CR3/TLB reload — sharing RAM makes communication fast, and makes data races possible.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
              <ProcessVsThreadSvg />
              <div className="lab-grid-3">
                <div className="panel-box" style={{ borderTop: '3px solid var(--accent)', padding: '0.55rem 0.75rem' }}>
                  <div className="panel-box-title" style={{ color: 'var(--accent)', marginBottom: '0.2rem' }}>
                    PID (Process ID) &amp; TID (Thread ID)
                  </div>
                  <p style={{ margin: 0, fontSize: '0.77rem', color: 'var(--text-secondary)', lineHeight: 1.45 }}>
                    Every thread has a unique execution ID (<strong>TID</strong> via <code>gettid()</code>), while user
                    space calls the whole process’s shared ID its <strong>PID</strong> (<code>getpid()</code>).
                  </p>
                </div>
                <div className="panel-box" style={{ borderTop: '3px solid var(--purple)', padding: '0.55rem 0.75rem' }}>
                  <div className="panel-box-title" style={{ color: 'var(--purple)', marginBottom: '0.2rem' }}>
                    TGID (Thread Group ID)
                  </div>
                  <p style={{ margin: 0, fontSize: '0.77rem', color: 'var(--text-secondary)', lineHeight: 1.45 }}>
                    The Linux kernel’s shared group ID tying all sibling threads to one process. In fact,{' '}
                    <code>getpid()</code> returns the kernel <strong>TGID</strong> (4200 above)!
                  </p>
                </div>
                <div className="panel-box" style={{ borderTop: '3px solid var(--ok)', padding: '0.55rem 0.75rem' }}>
                  <div className="panel-box-title" style={{ color: 'var(--ok)', marginBottom: '0.2rem' }}>
                    CR3 (x86-64 Page-Table Root Register)
                  </div>
                  <p style={{ margin: 0, fontSize: '0.77rem', color: 'var(--text-secondary)', lineHeight: 1.45 }}>
                    The CPU control register holding the physical address of the active page table (Ch 4). Sibling
                    threads share one <strong>CR3</strong>, so thread switches keep the TLB warm!
                  </p>
                </div>
              </div>
            </div>
          ),
          terms: ['mm_struct', 'task_struct', 'PID', 'TGID', 'TID', 'CR3', 'clone()', 'CLONE_VM', 'multithreaded fork'],
          notes: (
            <>
              <p>
                In Chapter 2 and Chapter 4, a <strong>process</strong> bundled two distinct concepts together: an
                isolation boundary (its <code>mm_struct</code> page tables, open file descriptor table, and UID/GID)
                and an active thread of execution (CPU registers + stack). A <strong>thread</strong> separates those
                two concerns: multiple threads share one process’s virtual address space while each owns an
                independent register context, user stack (bounded by a non-accessible <strong>guard page</strong> to
                catch stack overflows as <code>SIGSEGV</code> instead of silently corrupting a sibling thread’s stack),
                kernel stack, and scheduler state. Always reclaim exited thread stacks via <code>pthread_join()</code>{' '}
                or mark fire-and-forget threads with <code>pthread_detach()</code> to avoid leaking virtual memory.
              </p>
              <Callout kind="production" title="Linux Has No Separate 'Thread' Kernel Object">
                Linux implements both processes and threads as identical <code>struct task_struct</code> objects
                created via the unified <code>clone()</code> / <code>clone3()</code> syscall. Calling{' '}
                <code>pthread_create()</code> simply invokes <code>clone()</code> with{' '}
                <code>CLONE_VM | CLONE_FS | CLONE_FILES | CLONE_SIGHAND | CLONE_THREAD | CLONE_SETTLS</code>:
                <ul>
                  <li>
                    <strong><code>pid</code> vs. <code>tgid</code>:</strong> Every thread gets a unique kernel{' '}
                    <code>pid</code> (exposed to user space as <code>gettid()</code>), while all threads in the
                    same process share one <strong>Thread Group ID</strong> (<code>tgid</code>, returned by{' '}
                    <code>getpid()</code>).
                  </li>
                  <li>
                    <strong>Zero TLB flush on intra-process context switch:</strong> Because sibling threads point
                    to the exact same <code>mm_struct</code>, the scheduler sees <code>prev-&gt;mm == next-&gt;mm</code>{' '}
                    and skips reloading <code>CR3</code>, keeping the L1/L2 TLB warm!
                  </li>
                </ul>
              </Callout>
              <Callout kind="pitfall" title="Staff Production Hazard: Never Call fork() Arbitrarily Inside a Multithreaded Process">
                POSIX specifies that calling <code>fork()</code> from a multithreaded process duplicates{' '}
                <strong>ONLY the calling thread</strong> into the child — every other thread vanishes instantly while
                leaving the heap and all mutexes frozen at that exact snapshot! If Thread B happened to hold{' '}
                <code>glibc</code>’s internal <code>malloc()</code> arena lock or a logging mutex at the moment Thread A
                called <code>fork()</code>, that mutex remains <strong>permanently locked in the child process</strong>{' '}
                with no surviving owner to unlock it — causing the child to deadlock forever on its very next{' '}
                <code>malloc()</code> or <code>printf()</code> call! Between <code>fork()</code> and{' '}
                <code>execve()</code>, a multithreaded child may call <em>only</em> async-signal-safe syscalls (better
                yet, use <code>posix_spawn()</code> directly).
              </Callout>
            </>
          ),
        },
        {
          id: 'critical-sections-race-conditions-atomicity',
          title: 'Critical Sections, Race Conditions & Atomicity',
          subtitle: 'One line of high-level code (balance = balance + 1) is NOT indivisible — it splits into LOAD → ADD → STORE that two threads can interleave.',
          tag: 'Concurrency Foundations',
          takeaway: 'A race condition occurs when correctness depends on scheduler interleaving; protecting every critical section restores all-or-nothing atomicity.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
              <CriticalSectionRaceSvg />
              <div className="lab-grid-3">
                <div className="panel-box" style={{ borderTop: '3px solid var(--accent)' }}>
                  <div className="panel-box-title" style={{ color: 'var(--accent)' }}>Critical Section</div>
                  <p style={{ margin: 0, fontSize: '0.79rem', color: 'var(--text-secondary)', lineHeight: 1.48 }}>
                    A code region accessing shared mutable state (like <code>balance</code> or a linked list) that{' '}
                    <strong>at most one thread</strong> may execute at a time to preserve invariants.
                  </p>
                </div>
                <div className="panel-box" style={{ borderTop: '3px solid var(--danger)' }}>
                  <div className="panel-box-title" style={{ color: 'var(--danger)' }}>Race Condition</div>
                  <p style={{ margin: 0, fontSize: '0.79rem', color: 'var(--text-secondary)', lineHeight: 1.48 }}>
                    Program outcome depends on the unpredictable relative timing of threads (preemption or multi-core
                    parallelism). Above, both threads read stale <code>100</code> and lose one increment!
                  </p>
                </div>
                <div className="panel-box" style={{ borderTop: '3px solid var(--ok)' }}>
                  <div className="panel-box-title" style={{ color: 'var(--ok)' }}>Atomicity</div>
                  <p style={{ margin: 0, fontSize: '0.79rem', color: 'var(--text-secondary)', lineHeight: 1.48 }}>
                    “All-or-nothing” indivisibility: an operation appears to happen instantaneously — no other thread
                    can observe or interleave with its intermediate <code>LOAD/ADD/STORE</code> steps.
                  </p>
                </div>
              </div>
            </div>
          ),
          terms: ['critical section', 'race condition', 'data race', 'lost update', 'atomicity', 'interleaving'],
          notes: (
            <>
              <p>
                Notice that this lost-update bug does <strong>not</strong> even require two CPU cores! On a single-core
                CPU, a timer interrupt can preempt Thread A right between <code>LOAD rA ← [balance]</code> and{' '}
                <code>STORE [balance] ← 101</code>, switch to Thread B (which runs the entire update to{' '}
                <code>101</code>), and then resume Thread A — which blindly overwrites <code>balance</code> with its
                stale register value <code>101</code>.
              </p>
              <Callout kind="invariant" title="Data Race vs. Race Condition (Subtle Distinction)">
                <ul>
                  <li>
                    <strong>Data Race (low-level memory bug):</strong> Two threads concurrently access the{' '}
                    <em>same memory location</em>, at least one access is a write, and there is no synchronization
                    ordering them. (In C/C++/Rust, a data race is <strong>Undefined Behavior</strong>!)
                  </li>
                  <li>
                    <strong>Race Condition (higher-level logic bug):</strong> A timing-dependent correctness bug that
                    can exist <em>even with zero data races</em> — for example, locking a bank account to check{' '}
                    <code>if (balance &gt;= 50)</code>, releasing the lock, and re-acquiring it to subtract{' '}
                    <code>50</code> (a classic check-then-act / TOCTOU race!).
                  </li>
                </ul>
              </Callout>
            </>
          ),
        },
        {
          id: 'three-requirements-of-mutual-exclusion',
          title: 'The Three Formal Requirements of Mutual Exclusion',
          subtitle: 'Dijkstra’s 1965 Critical-Section Problem defines three properties every valid lock must satisfy — and shows why a plain boolean flag fails.',
          tag: 'Formal Theory',
          fragments: 2,
          takeaway: 'Any correct lock guarantees Mutual Exclusion, Progress (no deadlock), and Bounded Waiting (no starvation) — a naive flag fails Mutual Exclusion!',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
              <div className="lab-grid-3">
                <Fragment index={0} focusMode="highlight">
                  <div className="panel-box" style={{ borderTop: '3px solid var(--danger)', height: '100%' }}>
                    <div className="panel-box-title" style={{ color: 'var(--danger)' }}>
                      1. Mutual Exclusion (Safety)
                    </div>
                    <p style={{ margin: 0, fontSize: '0.8rem', color: 'var(--text-secondary)', lineHeight: 1.5 }}>
                      If Thread A is executing inside its critical section, <strong>no other thread</strong> may enter
                      the same critical section simultaneously. (“Nothing bad ever happens.”)
                    </p>
                  </div>
                </Fragment>

                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box" style={{ borderTop: '3px solid var(--accent)', height: '100%' }}>
                    <div className="panel-box-title" style={{ color: 'var(--accent)' }}>
                      2. Progress (Deadlock Freedom)
                    </div>
                    <p style={{ margin: 0, fontSize: '0.8rem', color: 'var(--text-secondary)', lineHeight: 1.5 }}>
                      If the critical section is free and one or more threads want to enter, one of them{' '}
                      <strong>must</strong> be chosen in finite time — threads outside the CS cannot block entry.
                    </p>
                  </div>
                </Fragment>

                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box" style={{ borderTop: '3px solid var(--ok)', height: '100%' }}>
                    <div className="panel-box-title" style={{ color: 'var(--ok)' }}>
                      3. Bounded Waiting (No Starvation)
                    </div>
                    <p style={{ margin: 0, fontSize: '0.8rem', color: 'var(--text-secondary)', lineHeight: 1.5 }}>
                      Once Thread A requests entry, there is a finite bound on how many times other threads can enter
                      before Thread A gets its turn — preventing indefinite starvation (e.g., FIFO queues).
                    </p>
                  </div>
                </Fragment>
              </div>

              <StateTrace
                title="Why a Naive Boolean Flag (while (flag == 1); flag = 1;) Fails Mutual Exclusion"
                columns={['Step', 'Thread / Action', 'State Transition']}
                steps={[
                  {
                    label: 't0 · Initial',
                    summary: 'Lock is free (flag = 0). Both Thread A and Thread B are about to call lock().',
                    status: 'normal',
                    state: { flag: '0 (free)', 'Thread A': 'before while (flag == 1)', 'Thread B': 'before while (flag == 1)', 'In CS': 'None' },
                  },
                  {
                    label: 't1 · A checks',
                    summary: 'Thread A reads flag == 0 and exits the while loop — then gets preempted BEFORE setting flag = 1!',
                    status: 'normal',
                    state: { flag: '0 (stale!)', 'Thread A': 'passed while, ready to set flag=1', 'Thread B': 'before while (flag == 1)', 'In CS': 'None' },
                  },
                  {
                    label: 't2 · B checks',
                    summary: 'Thread B ALSO reads flag == 0, exits its while loop, and writes flag = 1 to enter the Critical Section.',
                    status: 'normal',
                    state: { flag: '1 (held by B)', 'Thread A': 'still about to execute flag = 1', 'Thread B': 'entered Critical Section!', 'In CS': 'B' },
                  },
                  {
                    label: 't3 · BOTH inside!',
                    summary: 'Thread A resumes, blindly executes flag = 1, and enters the Critical Section alongside B — Mutual Exclusion violated!',
                    status: 'fault',
                    state: { flag: '1 (overwritten)', 'Thread A': 'entered Critical Section!', 'Thread B': 'still inside Critical Section!', 'In CS': 'A & B (CORRUPTION!)' },
                  },
                ]}
              />
            </div>
          ),
          terms: ['mutual exclusion', 'progress', 'bounded waiting', 'starvation', 'safety vs liveness', 'Peterson algorithm', 'check-then-set'],
          notes: (
            <>
              <p>
                Notice the classic distributed-systems &amp; OS taxonomy behind these three axioms:
              </p>
              <ul>
                <li>
                  <strong>Mutual Exclusion</strong> is a <em>safety property</em> (corrupted state can never be undone).
                </li>
                <li>
                  <strong>Progress</strong> and <strong>Bounded Waiting</strong> are <em>liveness properties</em>
                  (“something good eventually happens” — the system makes forward progress and no thread waits forever).
                </li>
                <li>
                  <strong>What about strict alternation (<code>while (turn != me) ;</code>)?</strong> Strict
                  alternation satisfies Mutual Exclusion, but violates <strong>Progress</strong>: if Thread 0 finishes
                  and never wants the lock again, Thread 1 can enter once, set <code>turn = 0</code>, and then wait
                  forever even though nobody is in the critical section!
                </li>
              </ul>
              <Callout kind="pitfall" title="Why Software-Only Solutions (Dekker 1965 / Peterson 1981) Fail on Modern CPUs">
                Peterson’s algorithm famously satisfies all three requirements using only plain loads and stores —{' '}
                <em>under Sequential Consistency</em>. On real x86-TSO, ARM64, and RISC-V CPUs, private store buffers
                reorder the store to <code>flag[i] = true</code> past the load of <code>flag[j]</code>, letting BOTH
                threads enter the critical section simultaneously unless you insert full hardware memory barriers! That
                is why Section 5.1.2 introduces <strong>MESI cache coherence, hardware atomic RMWs, and memory
                models</strong>.
              </Callout>
            </>
          ),
          references: [
            {
              label: 'Solution of a Problem in Concurrent Programming Control',
              authors: 'Edsger W. Dijkstra',
              venue: 'Communications of the ACM',
              year: 1965,
            },
            {
              label: 'Myths About the Mutual Exclusion Problem',
              authors: 'Gary L. Peterson',
              venue: 'Information Processing Letters',
              year: 1981,
            },
          ],
        },
        {
          id: 'threading-models-1-1-vs-mn',
          title: '1:1 (Linux NPTL) vs. M:N (Go Runtime) Threading Models',
          subtitle: 'Should the OS kernel schedule every concurrent task, or should a user-space runtime multiplex thousands of tasks onto OS threads?',
          tag: 'Architecture Trade-Off',
          fragments: 1,
          takeaway: '1:1 NPTL wins for general POSIX systems; M:N wins when a managed runtime controls stacks, preemption safepoints, and non-blocking I/O.',
          visual: (
            <div className="lab-grid-2">
              <Fragment index={0} focusMode="highlight">
                <div className="panel-box" style={{ borderTop: '3px solid var(--accent)', height: '100%' }}>
                  <div className="panel-box-title" style={{ color: 'var(--accent)' }}>
                    1:1 Model — Linux Native POSIX Thread Library (NPTL)
                  </div>
                  <ul style={{ margin: 0, paddingLeft: '1.15rem', fontSize: '0.82rem', color: 'var(--text-secondary)', lineHeight: 1.55 }}>
                    <li><strong>Mapping:</strong> 1 user thread = 1 kernel <code>task_struct</code> scheduled directly by EEVDF/CFS across all cores.</li>
                    <li><strong>Blocking syscalls:</strong> Free &amp; transparent — if Thread A blocks in <code>read()</code>, kernel runs Thread B immediately.</li>
                    <li><strong>Cost:</strong> Fixed virtual stack reservation (~2–8 MiB), kernel stack (16 KiB on x86-64), and ~1–3 µs kernel context-switch overhead.</li>
                    <li><strong>Sweet spot:</strong> Hundreds to ~10k threads; arbitrary C/C++/Rust FFI &amp; blocking syscalls.</li>
                  </ul>
                </div>
              </Fragment>
              <Fragment index={1} focusMode="highlight">
                <div className="panel-box" style={{ borderTop: '3px solid var(--teal)', height: '100%' }}>
                  <div className="panel-box-title" style={{ color: 'var(--teal)' }}>
                    M:N Model — Go Runtime (G-M-P Scheduler)
                  </div>
                  <ul style={{ margin: 0, paddingLeft: '1.15rem', fontSize: '0.82rem', color: 'var(--text-secondary)', lineHeight: 1.55 }}>
                    <li><strong>Mapping:</strong> <em>M</em> lightweight <strong>Goroutines</strong> (<code>G</code>) multiplexed across <em>P</em> logical <strong>Processors</strong> onto <em>N</em> OS <strong>Machine</strong> threads (<code>M</code>).</li>
                    <li><strong>Cost:</strong> Tiny <strong>2 KiB</strong> contiguous growable stack + ~100–200 ns user-space switch (no syscall, no ring transition!).</li>
                    <li><strong>I/O integration:</strong> Sockets/timers park <code>G</code> on a non-blocking OS I/O poller (<code>epoll</code>/<code>kqueue</code>); blocking C calls (<code>cgo</code>) or disk I/O call <code>handoffp()</code> to hand processor <code>P</code> to another OS thread <code>M</code>.</li>
                    <li><strong>Sweet spot:</strong> 100,000–1,000,000+ concurrent network tasks in a managed runtime.</li>
                  </ul>
                </div>
              </Fragment>
            </div>
          ),
          terms: ['NPTL', '1:1 threading', 'M:N threading', 'G-M-P scheduler', 'scheduler activations', 'epoll netpoller'],
          notes: (
            <>
              <p>
                Historically, Unix systems experimented heavily with general-purpose POSIX M:N threading (Solaris
                LWP/threads, FreeBSD KSE based on Anderson et al.’s <em>Scheduler Activations</em>, and Linux
                NGPT). Every general-purpose POSIX M:N implementation eventually lost to <strong>1:1</strong>{' '}
                (Linux’s <strong>NPTL — Native POSIX Thread Library</strong> in 2002–2003, FreeBSD libthr, Solaris 9+
                1:1 default) for three reasons:
              </p>
              <ol>
                <li>
                  <strong>C/C++ ABI stacks cannot safely move:</strong> Arbitrary C pointers can point into stack
                  frames, preventing a C runtime from copying/growing tiny stacks without risking dangling pointers.
                </li>
                <li>
                  <strong>Blocking syscalls &amp; page faults stall the OS thread:</strong> If a user-space thread
                  takes a major page fault or calls a blocking C library function, the entire underlying OS thread
                  parks unless the kernel adds complex <strong>upcall machinery</strong> (kernel-to-user-space
                  callbacks that notify the user scheduler whenever an OS thread blocks or unblocks, as in Scheduler
                  Activations).
                </li>
                <li>
                  <strong>Signal &amp; priority mismatch:</strong> User-space schedulers fight the kernel scheduler
                  over core affinity, kernel sleep/wake calls (Section 5.3.2), and POSIX per-thread signals.
                </li>
              </ol>
              <p>
                <strong>Why Go (and Erlang/BEAM, Rust Tokio) succeeds where POSIX M:N failed:</strong> Go controls
                the compiler, garbage collector (which knows every stack pointer and can safely relocate a 2 KiB
                goroutine stack when it grows), asynchronous preemption (via <code>SIGURG</code> since Go 1.14),
                and all standard library network I/O (wrapping every socket in non-blocking <code>epoll</code>/<code>kqueue</code>).
              </p>
            </>
          ),
          references: [
            {
              label: 'The Native POSIX Thread Library for Linux',
              authors: 'Ulrich Drepper & Ingo Molnar',
              venue: 'Red Hat Technical Paper',
              year: 2003,
            },
            {
              label: 'Scheduler Activations: Effective Kernel Support for the User-Level Management of Parallelism',
              authors: 'Thomas E. Anderson, Brian N. Bershad, Edward D. Lazowska, & Henry M. Levy',
              venue: 'ACM TOCS',
              year: 1992,
            },
          ],
        },
        {
          id: 'lauer-needham-threads-vs-events',
          title: 'Lauer–Needham Duality (1979) & Threads-vs-Events Synthesis',
          subtitle: 'Why threads+monitors and event loops+message-passing are structurally isomorphic — and how SEDA, Capriccio, epoll, io_uring, and Go M:N resolve the real implementation bottlenecks.',
          tag: 'Graduate Seminar',
          fragments: 1,
          takeaway: 'Lauer & Needham proved procedure/thread systems and message/event systems are formal duals; real winners (Go M:N, io_uring, Capriccio) differ only in stack overhead, I/O batching, and cache locality.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.7rem' }}>
              <div style={{ overflowX: 'auto' }}>
                <table className="state-trace-table">
                  <thead>
                    <tr>
                      <th>Procedure-Oriented (Threads + Monitors)</th>
                      <th>Message-Oriented (Events + Dispatchers)</th>
                      <th>Modern Runtime / Kernel Synthesis</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr>
                      <td>Process / Thread + local call stack</td>
                      <td>Event handler + explicit continuation / state struct</td>
                      <td style={{ fontSize: '0.77rem' }}><strong>Capriccio (2003):</strong> compiler-analyzed linked stacks give M:N threads event-loop memory scaling</td>
                    </tr>
                    <tr>
                      <td>Monitor mutual-exclusion lock</td>
                      <td>Single-threaded event loop owning private state</td>
                      <td style={{ fontSize: '0.77rem' }}><strong>SEDA (2001):</strong> bounded thread-pool stages connected by explicit event queues with admission control</td>
                    </tr>
                    <tr>
                      <td>Synchronous RPC / <code>cond_wait()</code></td>
                      <td><code>SendMessage()</code> + <code>AwaitReply()</code></td>
                      <td style={{ fontSize: '0.77rem' }}><strong>Go M:N / Rust <code>async</code>:</strong> user-space syntax looks threaded; runtime parks on <code>epoll</code>/<code>io_uring</code></td>
                    </tr>
                    <tr>
                      <td>Preemptive kernel scheduling (<code>EEVDF</code>)</td>
                      <td>Cooperative run-to-completion event dispatch</td>
                      <td style={{ fontSize: '0.77rem' }}><strong>Linux <code>io_uring</code>:</strong> shared SQ/CQ rings eliminate per-I/O syscalls across both models</td>
                    </tr>
                  </tbody>
                </table>
              </div>
              <Fragment index={1} focusMode="highlight">
                <div className="lab-grid-2">
                  <div className="panel-box" style={{ borderTop: '3px solid var(--accent)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--accent)' }}>
                      Lauer–Needham Equivalence Theorem (1979)
                    </div>
                    <p style={{ margin: 0, fontSize: '0.78rem', color: 'var(--text-secondary)', lineHeight: 1.5 }}>
                      Given identical scheduling and primitives, any program in a <strong>procedure/monitor</strong>{' '}
                      architecture maps 1-to-1 to a <strong>message/event</strong> architecture with invariant asymptotic
                      performance. Choosing between them is an engineering choice over <em>stack vs. state-machine ergonomics</em>.
                    </p>
                  </div>
                  <div className="panel-box" style={{ borderTop: '3px solid var(--purple)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--purple)' }}>
                      Where the Duality Breaks in Practice
                    </div>
                    <p style={{ margin: 0, fontSize: '0.78rem', color: 'var(--text-secondary)', lineHeight: 1.5 }}>
                      Real bottlenecks come from OS/compiler coupling: <strong><code>epoll</code></strong> still requires
                      1 syscall per readiness event plus buffered-file blocking (<code>io-wq</code> vs{' '}
                      <strong><code>io_uring</code></strong>), while raw 1:1 OS threads burn MiB virtual stacks and kernel traps
                      unlike <strong>Go M:N</strong> goroutines.
                    </p>
                  </div>
                </div>
              </Fragment>
            </div>
          ),
          terms: ['Lauer-Needham duality', 'SEDA', 'Capriccio', 'event-driven architecture', 'epoll', 'io_uring', 'M:N goroutines'],
          notes: (
            <>
              <p>
                Lauer &amp; Needham (1979) settled the first “threads vs. events” flame war by proving that the two
                canonical OS structuring paradigms are exact <strong>syntactic duals</strong>:
              </p>
              <ul>
                <li>
                  In a <strong>message/event system</strong>, a few long-lived dispatchers wait on message queues and
                  store per-request state explicitly on the heap (manual “stack ripping” in C, or compiler-generated
                  state machines in Rust <code>async</code>).
                </li>
                <li>
                  In a <strong>procedure/thread system</strong>, each request gets a sequential stack and blocks inside
                  monitor locks/condition variables — which Ousterhout (1996) critiqued for lock bugs and heavy 1:1
                  kernel thread stacks.
                </li>
              </ul>
              <Callout kind="research" title="SEDA (2001) & Capriccio (2003) → Modern epoll / io_uring / Go">
                <strong>SEDA</strong> (Welsh et al., SOSP 2001) bridged the gap with staged event-driven pipelines and
                dynamic thread-pool sizing to prevent overload collapse; <strong>Capriccio</strong> (von Behren et al.,
                SOSP 2003) answered back with compiler-inserted stack checkpoints, achieving 100k+ user-level threads
                with static stack safety. Modern systems converge on this synthesis: <strong>Go’s M:N runtime</strong>{' '}
                gives developers synchronous thread code backed by a non-blocking <code>epoll</code>/<code>kqueue</code>{' '}
                netpoller, while <strong>Linux <code>io_uring</code></strong> removes the syscall boundary entirely for
                both event loops and user-space fiber schedulers.
              </Callout>
            </>
          ),
          references: [
            {
              label: 'On the Duality of Operating System Structures',
              authors: 'Hugh C. Lauer & Roger M. Needham',
              venue: 'ACM SIGOPS Operating Systems Review',
              year: 1979,
            },
            {
              label: 'SEDA: An Architecture for Well-Conditioned, Scalable Internet Services',
              authors: 'Matt Welsh, David Culler, & Eric Brewer',
              venue: 'ACM SOSP',
              year: 2001,
            },
            {
              label: 'Capriccio: Scalable Threads for Internet Services',
              authors: 'Rob von Behren, Jeremy Condit, Feng Zhou, George C. Necula, & Eric Brewer',
              venue: 'ACM SOSP',
              year: 2003,
            },
          ],
        },
        {
          id: 'tls-fs-and-percpu-gs',
          title: 'Avoiding Contention by Construction: User TLS (%fs) & Kernel Per-CPU (%gs)',
          subtitle: 'Before synchronizing shared data, ask whether it needs to be shared at all: hardware segment base registers give O(1) private per-thread and per-CPU storage.',
          tag: 'Hardware Mechanism',
          fragments: 1,
          takeaway: 'Sharing memory is what creates races and lock cost — per-thread TLS (%fs) and per-CPU kernel storage (%gs) eliminate contention by construction.',
          visual: (
            <div className="lab-grid-2">
              <Fragment index={0} focusMode="highlight">
                <div className="panel-box" style={{ borderTop: '3px solid var(--accent)', height: '100%' }}>
                  <div className="panel-box-title" style={{ color: 'var(--accent)' }}>
                    User Space: Thread-Local Storage (TLS via %fs on x86-64)
                  </div>
                  <div className="mono" style={{ background: 'var(--bg-code)', padding: '0.45rem 0.6rem', borderRadius: 6, fontSize: '0.78rem', marginBottom: '0.5rem' }}>
                    mov eax, DWORD PTR fs:[-0x40]  ; read errno
                  </div>
                  <ul style={{ margin: 0, paddingLeft: '1.15rem', fontSize: '0.81rem', color: 'var(--text-secondary)', lineHeight: 1.55 }}>
                    <li>On thread creation, <code>glibc</code> sets the CPU’s <code>FS</code> base Model-Specific Register (<code>IA32_FS_BASE</code>) via <code>arch_prctl(ARCH_SET_FS)</code> (or the unprivileged <code>WRFSBASE</code> instruction).</li>
                    <li>Every thread’s <code>%fs:0</code> points to its private Thread Control Block (TCB), storing <code>errno</code>, stack canary (<code>%fs:0x28</code>), and <code>thread_local</code> / <code>__thread</code> variables.</li>
                    <li>On ARM64, the equivalent user thread-pointer register is <code>TPIDR_EL0</code>.</li>
                  </ul>
                </div>
              </Fragment>
              <Fragment index={1} focusMode="highlight">
                <div className="panel-box" style={{ borderTop: '3px solid var(--purple)', height: '100%' }}>
                  <div className="panel-box-title" style={{ color: 'var(--purple)' }}>
                    Kernel Space: Per-CPU Data (%gs + SWAPGS)
                  </div>
                  <div className="mono" style={{ background: 'var(--bg-code)', padding: '0.45rem 0.6rem', borderRadius: 6, fontSize: '0.78rem', marginBottom: '0.5rem' }}>
                    swapgs                         ; kernel syscall entry<br />
                    mov rax, QWORD PTR gs:current_task
                  </div>
                  <ul style={{ margin: 0, paddingLeft: '1.15rem', fontSize: '0.81rem', color: 'var(--text-secondary)', lineHeight: 1.55 }}>
                    <li>At Ring 3 → Ring 0 entry (<code>entry_SYSCALL_64</code>), <code>SWAPGS</code> atomically swaps user <code>IA32_GS_BASE</code> with kernel <code>IA32_KERNEL_GS_BASE</code> — giving instant access to this core’s kernel stack and per-CPU block without clobbering any general-purpose register!</li>
                    <li>Linux stores <code>current</code>, scheduler runqueues, SLUB allocator freelists, and per-core network/timer counters in per-CPU cache lines (<code>DEFINE_PER_CPU</code>).</li>
                    <li>Zero cross-core cache invalidations on hot paths (disable preemption or use single-instruction <code>this_cpu_inc()</code>).</li>
                  </ul>
                </div>
              </Fragment>
            </div>
          ),
          terms: ['TLS', 'IA32_FS_BASE', 'IA32_GS_BASE', 'SWAPGS', 'WRFSBASE', 'TPIDR_EL0', 'DEFINE_PER_CPU', 'current_task'],
          notes: (
            <>
              <p>
                Although x86-64 disabled legacy variable segmentation for <code>CS/DS/ES/SS</code> (forcing their
                base to 0), it explicitly preserved non-zero 64-bit base addresses for <code>FS</code> and{' '}
                <code>GS</code>. Both user runtimes and the Linux kernel rely on them on almost every function call:
              </p>
              <ul>
                <li>
                  <strong>Stack Smash Protector (SSP):</strong> Every compiler-protected C function loads its stack
                  canary from <code>%fs:0x28</code> on x86-64 Linux — one cycle, no memory indirection.
                </li>
                <li>
                  <strong>Why <code>this_cpu_inc(stat)</code> is lockless AND interrupt-safe on x86-64:</strong>{' '}
                  <code>inc QWORD PTR gs:offset</code> is a single x86 instruction without an expensive cross-core
                  atomic <code>LOCK</code> prefix (introduced in Section 5.1.2). Because local interrupts only fire{' '}
                  <em>between</em> instructions on that core and no remote core writes to this core’s private per-CPU
                  slice, it is atomic against local IRQs and preemption — avoiding the ~20-cycle penalty of a cross-core
                  hardware atomic!
                </li>
              </ul>
            </>
          ),
        },
      ],
    },
    {
      id: 'atomics-and-memory-ordering',
      number: '5.1.2',
      title: 'MESI Coherence, Hardware Atomic RMWs & Memory Consistency Models',
      depth: 'mechanism',
      summary:
        'How MESI 64-byte cache-line coherence and false sharing govern multi-core writes, how Compare-And-Swap (CAS), x86 LOCK, and ARM64 LL/SC/LSE build lock-free updates (and the ABA hazard), how store buffers create x86-TSO vs. ARM64/RISC-V reorderings, and how C++/Rust & Linux LKMM barriers tame both compiler and CPU.',
      prerequisites: ['Section 5.1.1 (Threads, Critical Sections & Mutual Exclusion)'],
      terms: ['MESI', 'RFO', 'false sharing', 'cache line', 'RMW', 'CAS', 'ABA problem', 'LOCK CMPXCHG', 'LL/SC', 'LDXR/STXR', 'ARMv8.1 LSE', 'Sequential Consistency', 'store buffer', 'x86-TSO', 'RVWMO', 'happens-before', 'acquire', 'release', 'seq_cst', 'smp_rmb', 'smp_wmb', 'READ_ONCE', 'WRITE_ONCE'],
      slides: [
        {
          id: 'mesi-coherence-and-false-sharing',
          title: 'MESI Cache Coherence & False Sharing: The Hardware Tax Behind Shared Writes',
          subtitle: 'CPU cores cache RAM in 64-byte lines inside private L1/L2 caches — writing to a shared line forces an interconnect Read-For-Ownership (RFO) invalidation across peer cores.',
          tag: 'Hardware Foundations',
          takeaway: 'Reads of a MESI Shared (S) line scale linearly across all cores; writes require exclusive Modified (M) ownership — even for unrelated variables sharing the same 64-byte line.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.8rem' }}>
              <MesiFalseSharingSvg />
              <div className="lab-grid-2">
                <div className="panel-box" style={{ borderTop: '3px solid var(--danger)' }}>
                  <div className="panel-box-title" style={{ color: 'var(--danger)' }}>Why Shared Writes Are 10×–50× Slower Than Reads</div>
                  <p style={{ margin: 0, fontSize: '0.79rem', color: 'var(--text-secondary)', lineHeight: 1.48 }}>
                    All cores can hold a 64-byte line simultaneously in MESI <strong>Shared (S)</strong> state (~1 ns L1
                    hit). The instant one core writes, hardware broadcasts a <strong>Read-For-Ownership (RFO)</strong>{' '}
                    message to invalidate every peer copy (<code>S → I</code>) before transitioning to{' '}
                    <strong>Modified (M)</strong> (~40–150+ ns across sockets!).
                  </p>
                </div>
                <div className="panel-box" style={{ borderTop: '3px solid var(--ok)' }}>
                  <div className="panel-box-title" style={{ color: 'var(--ok)' }}>False Sharing: Contention Without Logical Sharing</div>
                  <p style={{ margin: 0, fontSize: '0.79rem', color: 'var(--text-secondary)', lineHeight: 1.48 }}>
                    Because coherence operates on <strong>64-byte cache lines</strong> (not individual integers), two
                    cores incrementing adjacent struct fields bounce the exact same cache line back and forth! Pad hot
                    per-core fields with <code>alignas(64)</code> (C++/Rust) or <code>____cacheline_aligned_in_smp</code> (Linux).
                  </p>
                </div>
              </div>
            </div>
          ),
          terms: ['MESI', 'Modified Exclusive Shared Invalid', 'RFO', 'Read-For-Ownership', '64-byte cache line', 'false sharing', 'alignas(64)'],
          notes: (
            <>
              <p>
                Nearly every multi-core scaling cliff in Chapter 5 — from TAS/TTAS/Ticket spinlock collapse (Section
                5.2.2) to <code>rwlock_t</code> negative scaling (Section 5.4.1) and RCU/Seqlock linear scaling
                (Section 5.4.2) — reduces directly to <strong>MESI cache coherence</strong>:
              </p>
              <ul>
                <li>
                  <strong>M (Modified):</strong> Only this core has the line, and it is dirty (newer than DRAM). This
                  core must supply the line if another core requests it.
                </li>
                <li>
                  <strong>E (Exclusive):</strong> Only this core has the line, and it matches DRAM. A subsequent write
                  upgrades silently <code>E → M</code> with zero bus traffic!
                </li>
                <li>
                  <strong>S (Shared):</strong> One or more cores hold a clean read-only copy. Reads hit L1 at ~4 cycles
                  on every core concurrently with zero interconnect traffic!
                </li>
                <li>
                  <strong>I (Invalid):</strong> Copy is stale/absent; next read or write misses L1 and fetches over the
                  ring/mesh/UPI interconnect. (AMD CPUs add an <strong>O = Owned</strong> state in <strong>MOESI</strong>,
                  letting one dirty core share directly with readers without writing back to DRAM first; Intel adds{' '}
                  <strong>F = Forward</strong> in <strong>MESIF</strong>.)
                </li>
              </ul>
              <Callout kind="production" title="Detecting False Sharing in Production with perf c2c">
                On Linux, <code>perf c2c record</code> / <code>perf c2c report</code> (Cache-to-Cache) uses hardware
                PEBS sampling to pinpoint exact struct offsets suffering high <code>HITM</code> (Hit Modified in a
                remote core’s cache) stalls — immediately exposing false sharing in hot arrays, allocator pools, or
                Go/Java worker structs.
              </Callout>
            </>
          ),
        },
        {
          id: 'why-xpp-races-and-hardware-rmw',
          title: 'Hardware Atomic RMWs: Worked CAS Retry Loop, LL/SC & the ABA Problem',
          subtitle: 'Hardware Read-Modify-Write (RMW) instructions make Load + Modify + Store indivisible — enabling Compare-And-Swap (CAS) lock-free loops.',
          tag: 'Atomicity & CAS',
          takeaway: 'CAS(addr, expected, desired) updates memory only if unchanged; pair with tagged version counters or RCU to prevent ABA corruption.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.8rem' }}>
              <StateTrace
                title="Worked Lock-Free CAS Retry Loop: Concurrent Stack Push (head initially → Node A)"
                columns={['Location', 'Value', 'Change']}
                steps={[
                  {
                    label: '1. Both Read head',
                    summary: 'Core 0 wants to push Node C; Core 1 wants to push Node B. Both read expected = head (A) and set their new node’s next pointer to A.',
                    state: { 'Shared [head]': '→ A', 'Core 0 (push C)': 'exp=A, C.next=A', 'Core 1 (push B)': 'exp=A, B.next=A' },
                  },
                  {
                    label: '2. Core 1 CAS Wins',
                    summary: 'Core 1 executes CAS(&head, expected=A, desired=B). Hardware acquires MESI Modified ownership, sees head == A, and atomically swaps head → B (returns true)!',
                    state: { 'Shared [head]': '→ B → A', 'Core 0 (push C)': 'exp=A (now stale!)', 'Core 1 (push B)': 'CAS OK! Done' },
                  },
                  {
                    label: '3. Core 0 CAS Fails',
                    status: 'fault',
                    summary: 'Core 0 executes CAS(&head, expected=A, desired=C). Hardware sees actual head == B ≠ A → refuses to write, updates Core 0’s expected ← B, and returns false (zero lost update!).',
                    state: { 'Shared [head]': '→ B → A', 'Core 0 (push C)': 'CAS FAIL! exp←B', 'Core 1 (push B)': 'Done' },
                  },
                  {
                    label: '4. Core 0 Retries & Wins',
                    status: 'ok',
                    summary: 'Core 0 updates C.next = B and retries CAS(&head, expected=B, desired=C) → succeeds! Final stack is C → B → A with zero locks and zero lost nodes.',
                    state: { 'Shared [head]': '→ C → B → A', 'Core 0 (push C)': 'CAS OK! Done', 'Core 1 (push B)': 'Done' },
                  },
                ]}
              />
              <div className="lab-grid-3">
                <div className="panel-box" style={{ borderTop: '3px solid var(--accent)' }}>
                  <div className="panel-box-title" style={{ color: 'var(--accent)' }}>x86-64: LOCK Prefix</div>
                  <div className="mono" style={{ fontSize: '0.74rem', marginBottom: '0.2rem' }}>lock cmpxchg / lock xadd</div>
                  <div style={{ fontSize: '0.76rem', color: 'var(--text-muted)', lineHeight: 1.45 }}>
                    Acquires MESI <strong>Modified</strong> ownership via Read-For-Ownership (RFO) and defers incoming
                    cache snoops locally (~15–25 cycles). Global bus lock only if split across two 64B cache lines!
                  </div>
                </div>
                <div className="panel-box" style={{ borderTop: '3px solid var(--warn)' }}>
                  <div className="panel-box-title" style={{ color: 'var(--warn)' }}>ARMv8.0 &amp; RISC-V: LL/SC</div>
                  <div className="mono" style={{ fontSize: '0.74rem', marginBottom: '0.2rem' }}>ldxr/stxr · lr.w/sc.w</div>
                  <div style={{ fontSize: '0.76rem', color: 'var(--text-muted)', lineHeight: 1.45 }}>
                    <strong>Load-Linked / Store-Conditional:</strong> LL sets a hardware reservation monitor on the
                    cache line; SC commits only if no peer touched it. Under heavy contention, mutual retries can{' '}
                    <strong>livelock</strong> (endless retries with no progress).
                  </div>
                </div>
                <div className="panel-box" style={{ borderTop: '3px solid var(--ok)' }}>
                  <div className="panel-box-title" style={{ color: 'var(--ok)' }}>ARMv8.1+ LSE Atomics</div>
                  <div className="mono" style={{ fontSize: '0.74rem', marginBottom: '0.2rem' }}>casal / ldaddal / swpal</div>
                  <div style={{ fontSize: '0.76rem', color: 'var(--text-muted)', lineHeight: 1.45 }}>
                    Single-instruction <em>Large System Extensions</em> RMWs (and RISC-V <code>Zaamo</code>). Can run
                    directly at the shared L3/coherence home-node directory, ending LL/SC retry storms on 64–128 core servers!
                  </div>
                </div>
              </div>
            </div>
          ),
          terms: ['RMW', 'Read-Modify-Write', 'CAS', 'Compare-And-Swap', 'ABA problem', 'LOCK CMPXCHG', 'LOCK XADD', 'cache-line lock', 'split lock', 'LL/SC', 'Load-Linked Store-Conditional', 'LDXR/STXR', 'ARMv8.1 LSE', 'CASAL', 'lock-free vs wait-free'],
          notes: (
            <>
              <p>
                <strong>Compare-And-Swap (<code>CAS(addr, expected, desired)</code>)</strong> is the universal building
                block of lock-free algorithms (Herlihy consensus number ∞): it atomically checks{' '}
                <code>if (*addr == expected) &#123; *addr = desired; return true; &#125;</code>. Notice the difference
                between <strong>lock-free</strong> progress (at least <em>one</em> thread always makes progress in a
                finite number of steps — e.g., the CAS retry loop above, where a thread only retries if another thread
                succeeded!) and <strong>wait-free</strong> progress (<em>every</em> thread finishes in a bounded number
                of steps — e.g., a single <code>atomic_fetch_add</code>).
              </p>
              <Callout kind="pitfall" title="The Classic ABA Problem in Lock-Free CAS">
                Suppose Thread 1 wants to <code>pop()</code> from a lock-free stack: it reads <code>head = A</code> and{' '}
                <code>A-&gt;next = B</code>, then gets preempted right before <code>CAS(&amp;head, A, B)</code>. While
                Thread 1 sleeps, Thread 2 pops <code>A</code>, pops <code>B</code>, frees <code>B</code>, and pushes a
                recycled node allocated at the <strong>exact same address <code>A</code></strong> back onto{' '}
                <code>head</code> (now <code>A -&gt; C</code>). Thread 1 wakes up, executes <code>CAS(&amp;head, A, B)</code>,
                sees <code>head == A</code>, and <strong>succeeds</strong> — pointing <code>head</code> at the{' '}
                <em>freed</em> node <code>B</code> and corrupting the stack!
                <br />
                <strong>Fixes:</strong> (1) Pack a monotonically increasing version tag alongside the pointer using
                double-width CAS (<code>CMPXCHG16B</code> on x86-64: <code>(ptr, tag++)</code>); (2) use safe memory
                reclamation like <strong>Hazard Pointers</strong> or <strong>RCU</strong> (Topic 5.4) so <code>A</code>{' '}
                cannot be recycled while Thread 1 holds a reference.
              </Callout>
              <Callout kind="pitfall" title="Split-Lock Performance Catastrophe">
                Since the Intel Pentium Pro / P6, an aligned x86 <code>LOCK</code> instruction performs a local{' '}
                <strong>cache-line lock</strong> (acquiring MESI Modified ownership via RFO and briefly deferring snoops
                in L1d). However, if an unaligned 8-byte atomic straddles a 64-byte cache-line boundary, x86 must fall
                back to a global <strong>bus lock</strong> — halting memory traffic across <em>every core in the server</em>{' '}
                for ~1,000+ cycles! Modern Linux (<code>split_lock_detect=warn|fatal</code>) traps and throttles or
                kills processes issuing split locks to prevent cross-container Denial-of-Service.
              </Callout>
              <p>
                On 64+ core ARM servers (AWS Graviton2/3/4, Ampere Altra), compiling with{' '}
                <code>-march=armv8.1-a</code> or <code>-moutline-atomics</code> (GCC/Clang default on modern distros)
                to emit <strong>LSE</strong> (<code>LDADDAL</code>, <code>CASAL</code>) instead of ARMv8.0 LL/SC
                loops routinely yields <strong>2×–10× throughput gains</strong> on contended spinlocks and atomic
                counters.
              </p>
            </>
          ),
        },
        {
          id: 'store-buffers-and-memory-models',
          title: 'Store Buffers & Hardware Memory Ordering: x86-TSO vs. ARM64 / RISC-V',
          subtitle: 'Sequential Consistency (SC) requires one global order matching every core’s program order — real CPUs relax SC via store buffers to hide RFO latency.',
          tag: 'Hardware Memory Models',
          takeaway: 'Cache coherence (MESI) orders ONE address; a Memory Consistency Model governs MULTIPLE addresses — even x86-TSO reorders Store → Load.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
              <StoreBufferSvg />
              <div style={{ overflowX: 'auto' }}>
                <table className="state-trace-table">
                  <thead>
                    <tr>
                      <th>Architecture / Model</th>
                      <th>Load → Load</th>
                      <th>Load → Store</th>
                      <th>Store → Store</th>
                      <th>Store → Load</th>
                      <th>Hardware Fence / Acquire-Release</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr>
                      <td className="mono" style={{ fontWeight: 650 }}>Seq. Consistency (SC)</td>
                      <td style={{ color: 'var(--ok)' }}>Ordered</td>
                      <td style={{ color: 'var(--ok)' }}>Ordered</td>
                      <td style={{ color: 'var(--ok)' }}>Ordered</td>
                      <td style={{ color: 'var(--ok)' }}>Ordered</td>
                      <td className="mono" style={{ fontSize: '0.75rem' }}>Single global program-order interleaving (too slow)</td>
                    </tr>
                    <tr>
                      <td className="mono" style={{ fontWeight: 650, color: 'var(--accent)' }}>x86-64 (x86-TSO)</td>
                      <td style={{ color: 'var(--ok)' }}>Ordered</td>
                      <td style={{ color: 'var(--ok)' }}>Ordered</td>
                      <td style={{ color: 'var(--ok)' }}>Ordered</td>
                      <td style={{ color: 'var(--danger)', fontWeight: 700 }}>Reordered!</td>
                      <td className="mono" style={{ fontSize: '0.75rem' }}>MFENCE / LOCK (only S→L needs fence)</td>
                    </tr>
                    <tr>
                      <td className="mono" style={{ fontWeight: 650, color: 'var(--warn)' }}>ARM64 (ARMv8)</td>
                      <td style={{ color: 'var(--danger)' }}>Reordered</td>
                      <td style={{ color: 'var(--danger)' }}>Reordered</td>
                      <td style={{ color: 'var(--danger)' }}>Reordered</td>
                      <td style={{ color: 'var(--danger)' }}>Reordered</td>
                      <td className="mono" style={{ fontSize: '0.75rem' }}>LDAR/STLR (Acq/Rel) · DMB ISH (full barrier)</td>
                    </tr>
                    <tr>
                      <td className="mono" style={{ fontWeight: 650, color: 'var(--purple)' }}>RISC-V (RVWMO)</td>
                      <td style={{ color: 'var(--danger)' }}>Reordered</td>
                      <td style={{ color: 'var(--danger)' }}>Reordered</td>
                      <td style={{ color: 'var(--danger)' }}>Reordered</td>
                      <td style={{ color: 'var(--danger)' }}>Reordered</td>
                      <td className="mono" style={{ fontSize: '0.75rem' }}>fence rw,rw / .aq / .rl</td>
                    </tr>
                  </tbody>
                </table>
              </div>
              <div className="panel-box" style={{ borderLeft: '4px solid var(--accent)', background: 'var(--accent-soft)', padding: '0.55rem 0.8rem' }}>
                <div style={{ fontSize: '0.79rem', color: 'var(--text-secondary)', lineHeight: 1.48 }}>
                  <strong style={{ color: 'var(--accent)' }}>What does TSO (Total Store Order) mean?</strong>{' '}
                  On x86-64, every core’s stores drain out of its private FIFO store buffer in program order and become
                  globally visible in a single total order — so <strong>Load→Load, Load→Store, and Store→Store stay ordered</strong>.
                  Only <strong>Store→Load</strong> to a different address can appear reordered (when a newer load reads L1d
                  before an older buffered store drains to coherent cache).
                </div>
              </div>
            </div>
          ),
          terms: ['Sequential Consistency', 'store buffer', 'x86-TSO', 'Store-Load reordering', 'ARM64 weak ordering', 'RVWMO', 'MFENCE', 'DMB ISH', 'LDAR', 'STLR', 'store-buffer forwarding'],
          notes: (
            <>
              <p>
                <strong>Sequential Consistency (SC)</strong>, formalized by Leslie Lamport (1979), is the intuitive
                mental model programmers assume: <em>“the result of any execution is the same as if the operations of
                all processors were executed in some single sequential order, and each processor’s operations appear in
                that order as specified by its program.”</em> Under SC, no instruction ever appears reordered.
              </p>
              <p>
                Why do real CPUs abandon SC with <strong>Store Buffers</strong>? When Core 0 stores <code>x = 1</code>{' '}
                and cache line <code>x</code> is owned by Core 1, Core 0 must send an RFO invalidation across the
                interconnect and wait ~40–100 cycles for Core 1’s ACK. Rather than stalling the pipeline, Core 0 drops{' '}
                <code>x ← 1</code> into its private FIFO store buffer and executes the next instruction immediately!
              </p>
              <ul>
                <li>
                  <strong>Same-core store-buffer forwarding:</strong> If Core 0 itself subsequently reads{' '}
                  <code>x</code>, hardware snoops its own store buffer and returns <code>1</code> (preserving
                  single-threaded program semantics).
                </li>
                <li>
                  <strong>Cross-core Store-Load reordering (x86-TSO — Total Store Order):</strong> If Core 0
                  subsequently loads a <em>different</em> address <code>y</code>, the load hits L1d immediately while{' '}
                  <code>x ← 1</code> is still sitting in Core 0’s store buffer. Thus Core 0’s load of <code>y</code>{' '}
                  effectively happens <em>before</em> its older store of <code>x</code> becomes globally visible!
                </li>
                <li>
                  <strong>Weak architectures (ARM64, RISC-V Weak Memory Ordering / RVWMO, POWER):</strong> Cores also
                  reorder loads speculatively, coalesce/reorder stores, and use invalidation queues — relaxing{' '}
                  <em>all four</em> cross-address orderings unless explicit Acquire/Release instructions (ARM64{' '}
                  <code>LDAR</code> = Load-Acquire, <code>STLR</code> = Store-Release) or full barriers (<code>DMB ISH</code>{' '}
                  = Data Memory Barrier, Inner Shareable domain across all CPU cores) are emitted.
                </li>
              </ul>
              <Callout kind="invariant" title="Coherence ≠ Consistency">
                MESI/MOESI cache coherence guarantees only a total order of writes to a <strong>single cache line</strong>.
                A <strong>Memory Consistency Model</strong> (SC, x86-TSO, ARMv8, RVWMO, C11/LKMM) defines the legal
                global orderings across <strong>multiple distinct memory locations</strong>.
              </Callout>
            </>
          ),
          references: [
            {
              label: 'How to Make a Multiprocessor Computer That Correctly Executes Multiprocess Programs',
              authors: 'Leslie Lamport',
              venue: 'IEEE Transactions on Computers',
              year: 1979,
            },
            {
              label: 'x86-TSO: A Rigorous and Usable Programmer’s Model for x86 Multiprocessors',
              authors: 'Peter Sewell, Susmit Sarkar, Scott Owens, Francesco Zappa Nardelli, & Magnus O. Myreen',
              venue: 'Communications of the ACM',
              year: 2010,
            },
            {
              label: 'Frightening Small Children and Disconcerting Grown-ups: Concurrency in the Linux Kernel',
              authors: 'Jade Alglave, Luc Maranget, Paul E. McKenney, Andrea Parri, & Alan Stern',
              venue: 'ASPLOS',
              year: 2018,
            },
          ],
        },
        {
          id: 'acquire-release-and-compiler-barriers',
          title: 'Taming Compiler & CPU: Happens-Before, Acquire/Release & Linux LKMM',
          subtitle: 'Correct lock-free code constrains TWO reorderers (optimizing compiler + CPU pipeline) and maps cleanly between C++/Rust atomics and Linux kernel barriers.',
          tag: 'Ordering Primitives',
          fragments: 2,
          takeaway: 'Release → Acquire creates a cross-core happens-before edge; READ_ONCE/WRITE_ONCE stop compiler tearing/hoisting; smp_rmb/wmb/mb order raw loads & stores.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
              <div className="lab-grid-3">
                <Fragment index={0} focusMode="highlight">
                  <div className="panel-box" style={{ borderTop: '3px solid var(--danger)', height: '100%' }}>
                    <div className="panel-box-title" style={{ color: 'var(--danger)' }}>
                      Layer 1: Compiler Barriers
                    </div>
                    <div className="mono" style={{ background: 'var(--bg-code)', padding: '0.35rem 0.5rem', borderRadius: 5, fontSize: '0.73rem', marginBottom: '0.4rem' }}>
                      while (!READ_ONCE(ready))<br />
                      &nbsp;&nbsp;cpu_relax(); // PAUSE/YIELD hint
                    </div>
                    <p style={{ margin: 0, fontSize: '0.77rem', color: 'var(--text-secondary)', lineHeight: 1.46 }}>
                      Without <code>READ_ONCE()</code> / <code>WRITE_ONCE()</code> (or <code>Relaxed</code> atomics),
                      compilers can <strong>hoist</strong> loads out of loops or <strong>tear</strong> one 64-bit access
                      into two 32-bit accesses!
                    </p>
                  </div>
                </Fragment>

                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box" style={{ borderTop: '3px solid var(--ok)', height: '100%' }}>
                    <div className="panel-box-title" style={{ color: 'var(--ok)' }}>
                      Layer 2: Release → Acquire (Happens-Before)
                    </div>
                    <div className="mono" style={{ background: 'var(--bg-code)', padding: '0.35rem 0.5rem', borderRadius: 5, fontSize: '0.73rem', marginBottom: '0.4rem' }}>
                      data = 42; smp_store_release(&amp;ready, 1);<br />
                      if (smp_load_acquire(&amp;ready)) use(data);
                    </div>
                    <p style={{ margin: 0, fontSize: '0.77rem', color: 'var(--text-secondary)', lineHeight: 1.46 }}>
                      When Acquire reads the value written by Release, a <strong>happens-before edge</strong> guarantees
                      all prior writes (<code>data = 42</code>) are visible. Free on x86-TSO; emits{' '}
                      <code>STLR</code>/<code>LDAR</code> on ARM64!
                    </p>
                  </div>
                </Fragment>

                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box" style={{ borderTop: '3px solid var(--purple)', height: '100%' }}>
                    <div className="panel-box-title" style={{ color: 'var(--purple)' }}>
                      Layer 3: Pair &amp; Full Barriers (rmb/wmb/mb)
                    </div>
                    <div className="mono" style={{ background: 'var(--bg-code)', padding: '0.35rem 0.5rem', borderRadius: 5, fontSize: '0.73rem', marginBottom: '0.4rem' }}>
                      smp_rmb(); // orders Load → Load<br />
                      smp_wmb(); // orders Store → Store<br />
                      smp_mb();  // full Store → Load too!
                    </div>
                    <p style={{ margin: 0, fontSize: '0.77rem', color: 'var(--text-secondary)', lineHeight: 1.46 }}>
                      Release-Acquire does <strong>NOT</strong> stop Store→Load reordering! Mutual write-then-read
                      protocols (Dekker / wait queues) require full <code>smp_mb()</code> / <code>seq_cst</code>.
                    </p>
                  </div>
                </Fragment>
              </div>

              <div style={{ overflowX: 'auto' }}>
                <table className="state-trace-table">
                  <thead>
                    <tr>
                      <th>Ordering Level</th>
                      <th>C11 / C++11 / Rust Atomic</th>
                      <th>Linux Kernel (LKMM)</th>
                      <th>Guarantee &amp; Typical Hardware Cost</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr>
                      <td style={{ fontWeight: 650 }}>No-Tear Atomic</td>
                      <td className="mono" style={{ fontSize: '0.74rem' }}>memory_order_relaxed / Relaxed</td>
                      <td className="mono" style={{ fontSize: '0.74rem' }}>READ_ONCE() / WRITE_ONCE()</td>
                      <td style={{ fontSize: '0.76rem' }}>Single untorn access; stops compiler hoisting (0 CPU fences)</td>
                    </tr>
                    <tr>
                      <td style={{ fontWeight: 650, color: 'var(--ok)' }}>Acquire / Release</td>
                      <td className="mono" style={{ fontSize: '0.74rem' }}>acquire / release</td>
                      <td className="mono" style={{ fontSize: '0.74rem' }}>smp_load_acquire / smp_store_release</td>
                      <td style={{ fontSize: '0.76rem' }}>Establishes cross-core happens-before (free on x86; LDAR/STLR on ARM64)</td>
                    </tr>
                    <tr>
                      <td style={{ fontWeight: 650, color: 'var(--accent)' }}>Read / Write Fence</td>
                      <td className="mono" style={{ fontSize: '0.74rem' }}>atomic_thread_fence(acq/rel)</td>
                      <td className="mono" style={{ fontSize: '0.74rem' }}>smp_rmb() / smp_wmb()</td>
                      <td style={{ fontSize: '0.76rem' }}>Orders Load→Load (rmb) or Store→Store (wmb) — used by Seqlocks (5.4.2)</td>
                    </tr>
                    <tr>
                      <td style={{ fontWeight: 650, color: 'var(--purple)' }}>Full Barrier (SC)</td>
                      <td className="mono" style={{ fontSize: '0.74rem' }}>memory_order_seq_cst / SeqCst</td>
                      <td className="mono" style={{ fontSize: '0.74rem' }}>smp_mb() / smp_store_mb()</td>
                      <td style={{ fontSize: '0.76rem' }}>Flushes store buffer (stops Store→Load!): LOCK/MFENCE on x86, DMB ISH on ARM64</td>
                    </tr>
                  </tbody>
                </table>
              </div>
              <div className="panel-box" style={{ borderLeft: '4px solid var(--accent)', background: 'var(--accent-soft)', padding: '0.55rem 0.8rem' }}>
                <div style={{ fontSize: '0.79rem', color: 'var(--text-secondary)', lineHeight: 1.48 }}>
                  <strong style={{ color: 'var(--accent)' }}>What does TSO (Total Store Order) mean?</strong>{' '}
                  On x86-64, every core’s stores drain out of its private FIFO store buffer in program order and become
                  globally visible in a single total order — so <strong>Load→Load, Load→Store, and Store→Store stay ordered</strong>.
                  Only <strong>Store→Load</strong> to a different address can appear reordered (when a newer load reads L1d
                  before an older buffered store drains to coherent cache).
                </div>
              </div>
            </div>
          ),
          terms: ['READ_ONCE', 'WRITE_ONCE', 'load tearing', 'happens-before', 'memory_order_acquire', 'memory_order_release', 'memory_order_seq_cst', 'smp_load_acquire', 'smp_store_release', 'smp_rmb', 'smp_wmb', 'smp_mb', 'LKMM', 'cpu_relax'],
          notes: (
            <>
              <p>
                <strong>What is a <em>happens-before</em> edge?</strong> In C11/C++/Rust and the{' '}
                <strong>Linux Kernel Memory Model (LKMM)</strong>, if Thread A performs writes (e.g.,{' '}
                <code>data = 42</code>) followed by a <strong>Store-Release</strong> to <code>ready = 1</code>, and
                Thread B performs a <strong>Load-Acquire</strong> on <code>ready</code> that observes <code>1</code>,
                then Thread A’s Release <em>synchronizes-with</em> Thread B’s Acquire — establishing a transitive{' '}
                <strong>happens-before</strong> edge guaranteeing Thread B sees <code>data == 42</code>!
              </p>
              <ul>
                <li>
                  <strong>Load/store tearing:</strong> Without atomic/once annotations, a compiler is allowed to split a
                  64-bit load or store into two 32-bit instructions (or emit byte-by-byte copies), letting another core
                  observe a corrupted half-old, half-new value.
                </li>
                <li>
                  <strong><code>smp_rmb()</code> &amp; <code>smp_wmb()</code>:</strong> Read-read and write-write
                  barriers constrain only same-direction memory operations. On x86-TSO they are zero-cost compiler
                  barriers (since x86 hardware never reorders Load→Load or Store→Store), while on ARM64 they emit{' '}
                  <code>DMB ISHLD</code> / <code>DMB ISHST</code> — heavily used inside Linux Seqlocks (Section 5.4.2).
                </li>
                <li>
                  <strong>Why Acquire/Release is NOT enough for Store→Load:</strong> A Store-Release prevents earlier
                  ops sinking below it and a Load-Acquire prevents later ops floating above it (“one-way roach motel”).
                  Executing <code>store_release(x, 1)</code> followed by <code>load_acquire(y)</code> on the same core
                  still allows the load of <code>y</code> to float above the store of <code>x</code>! Only{' '}
                  <code>smp_mb()</code> / <code>memory_order_seq_cst</code> drains the store buffer (typically{' '}
                  <code>LOCK XCHG</code> or <code>LOCK OR [rsp], 0</code> on x86-64, which beats <code>MFENCE</code>{' '}
                  on modern Intel/AMD pipelines).
                </li>
                <li>
                  <strong><code>cpu_relax()</code>:</strong> Emits a spin-wait hint (x86 <code>PAUSE</code>, ARM64{' '}
                  <code>YIELD</code>) that reduces power and prevents out-of-order memory-order pipeline flushes (details
                  in Section 5.2.2).
                </li>
              </ul>
              <Callout kind="production" title="Linux Kernel Memory Model (LKMM) Rule">
                Plain C accesses to shared memory without a lock are Undefined Behavior in C11 and unsafe in Linux.
                Always wrap lockless shared accesses in <code>READ_ONCE()</code>/<code>WRITE_ONCE()</code> (or
                C++/Rust <code>std::atomic</code>) so the compiler treats them as single, untorn, non-hoistable
                memory operations.
              </Callout>
              <Callout kind="pitfall" title="HFT & Cloud Porting Trap: Code That 'Worked' on x86-TSO Breaks Silently on ARM64">
                In HFT matching engines, lock-free SPSC ring buffers, and high-throughput C++/Rust servers, developers
                frequently use <code>memory_order_relaxed</code> (or plain loads/stores) on ring-buffer head/tail
                indices. On x86-64 (TSO), Load→Load and Store→Store are ordered in hardware automatically, masking
                missing <code>acquire</code>/<code>release</code> annotations for years! When migrated to{' '}
                <strong>ARM64</strong> (AWS Graviton, Apple Silicon, Ampere), hardware freely reorders payload reads
                before the head-index load — silently corrupting order-book messages! Explicit{' '}
                <code>memory_order_release</code> (<code>STLR</code>) / <code>memory_order_acquire</code> (<code>LDAR</code>)
                is <em>free</em> on x86-TSO and mandatory for correctness on ARM64/RISC-V.
              </Callout>
            </>
          ),
          references: [
            {
              label: 'Linux Kernel Memory Barriers (Documentation/memory-barriers.txt)',
              authors: 'David Howells, Paul E. McKenney, Will Deacon, & Peter Zijlstra',
              note: 'Authoritative Linux kernel reference for smp_mb, smp_rmb, smp_wmb, smp_load_acquire, and smp_store_release.',
            },
          ],
        },
        {
          id: 'linearizability-herlihy-consensus-burns-lynch',
          title: 'Formal Foundations: Linearizability, Herlihy’s Consensus Hierarchy & Burns–Lynch Bound',
          subtitle: 'Why hardware CAS (consensus number ∞) is mathematically stronger than atomic read/write registers (consensus number 1) or fetch-and-add (2).',
          tag: 'Formal Derivation',
          takeaway: 'Linearizability is composable (unlike Sequential Consistency), CAS solves wait-free N-thread consensus (level ∞), and pure read/write mutual exclusion requires Ω(N) shared registers (Burns & Lynch 1993).',
          visual: (
            <Derivation
              title="Correctness, Wait-Free Consensus Power, and Register Lower Bounds"
              steps={[
                {
                  label: '1. Sequential Consistency (Lamport 1979) vs. Linearizability (Herlihy & Wing 1990)',
                  tex: '\\text{SC: } \\exists\\, \\pi \\text{ total order preserving program order } (<_P) \\qquad \\text{Lin: } \\text{SC} + \\text{real-time order } (\\text{ret}(o_1) <_{\\text{rt}} \\text{inv}(o_2) \\implies o_1 <_{\\pi} o_2)',
                  note: 'Crucial theorem (Herlihy & Wing): Linearizability is LOCAL (composable) — composing two linearizable objects yields a linearizable system. Sequential Consistency is NOT composable across independent objects!',
                },
                {
                  label: '2. Herlihy’s Consensus Hierarchy (Wait-Free Consensus Number c)',
                  tex: 'c(\\text{Read/Write}) = 1 \\;\\;\\prec\\;\\; c(\\text{TAS},\\, \\text{XCHG},\\, \\text{Fetch\\&Add},\\, \\text{Queue}) = 2 \\;\\;\\prec\\;\\; c(\\text{CAS},\\, \\text{LL/SC}) = \\infty',
                  note: 'Consensus number c is the max threads that can solve wait-free binary consensus using only that primitive + atomic registers. Because c(CAS) = ∞, Compare-And-Swap is UNIVERSAL: it can implement any wait-free concurrent object for any N threads.',
                },
                {
                  label: '3. Burns & Lynch (1993) Lower Bound for Read/Write Mutual Exclusion',
                  tex: '\\text{Any deadlock-free mutual exclusion over } N \\text{ processes using only R/W registers requires } \\ge N \\text{ shared registers } (\\Omega(N))',
                  note: 'By an indistinguishability/covering argument, each thread must leave a visible footprint in its own shared register before entering the CS — explaining why software-only Dekker/Peterson/Bakery algorithms scale poorly compared to 1-word hardware atomics (TAS/CAS).',
                },
              ]}
            />
          ),
          terms: ['linearizability', 'sequential consistency', 'Herlihy consensus hierarchy', 'wait-free', 'compare-and-swap', 'Burns-Lynch lower bound'],
          notes: (
            <>
              <p>
                Hardware instruction sets do not include <code>CMPXCHG</code> (x86) or <code>LDXR/STXR</code> /{' '}
                <code>CASAL</code> (ARM64) merely for convenience — Herlihy (1991) proved an impossibility barrier
                separating atomic reads/writes from Read-Modify-Write instructions:
              </p>
              <ul>
                <li>
                  <strong>Level 1 (Read/Write registers):</strong> Cannot solve wait-free consensus even for{' '}
                  <MathFormula tex="N = 2" /> threads! (Though <em>blocking</em> mutual exclusion like Peterson/Bakery
                  works under Sequential Consistency, Burns &amp; Lynch 1993 proved it still needs{' '}
                  <MathFormula tex="\ge N" /> distinct shared registers.)
                </li>
                <li>
                  <strong>Level 2 (<code>Test-and-Set</code>, <code>XCHG</code>, <code>Fetch-and-Add</code>):</strong>{' '}
                  Can solve wait-free consensus for 2 threads, but <em>cannot</em> solve wait-free consensus for 3+
                  threads.
                </li>
                <li>
                  <strong>Level <MathFormula tex="\infty" /> (<code>CAS</code>, <code>LL/SC</code>):</strong> Universal!
                  Any sequential object can be transformed into a wait-free linearizable concurrent object for arbitrary{' '}
                  <MathFormula tex="N" /> threads.
                </li>
              </ul>
            </>
          ),
          references: [
            {
              label: 'Linearizability: A Correctness Condition for Concurrent Objects',
              authors: 'Maurice P. Herlihy & Jeannette M. Wing',
              venue: 'ACM TOPLAS',
              year: 1990,
            },
            {
              label: 'Wait-Free Synchronization',
              authors: 'Maurice Herlihy',
              venue: 'ACM TOPLAS',
              year: 1991,
            },
            {
              label: 'Bounds on Shared Memory for Mutual Exclusion',
              authors: 'James E. Burns & Nancy A. Lynch',
              venue: 'Information and Computation',
              year: 1993,
            },
          ],
        },
        {
          id: 'dekker-x86-tso-check',
          title: 'Retrieval Check: The Store-Buffer Litmus Test on x86-64',
          subtitle: 'Predict what real Intel/AMD x86-64 silicon can produce without memory barriers.',
          tag: 'Retrieval Check',
          visual: (
            <CheckQuestion
              scenario="Initially x = 0, y = 0. Core 0 runs: WRITE_ONCE(x, 1); r1 = READ_ONCE(y);   Core 1 runs: WRITE_ONCE(y, 1); r2 = READ_ONCE(x);   No locks or smp_mb() barriers are used."
              prompt="On a real multi-core x86-64 CPU (x86-TSO), can BOTH cores observe r1 == 0 AND r2 == 0?"
              options={[
                {
                  id: 'a',
                  label: 'No — x86-64 has strong hardware cache coherence (MESI), which prevents all reordering',
                  detail: 'TSO forbids (0, 0) on x86; only ARM64 can see (0, 0)',
                },
                {
                  id: 'b',
                  label: 'Yes — x86-TSO allows Store-Load reordering via private FIFO store buffers, so both loads can read stale 0s from L3 before either store drains',
                  detail: 'Only an explicit full barrier (MFENCE or LOCK instruction) on both cores forbids (0, 0)',
                },
                {
                  id: 'c',
                  label: 'Only if the compiler reordered the instructions — READ_ONCE/WRITE_ONCE eliminates (0, 0) on x86-64',
                  detail: 'volatile prevents hardware store-buffer bypassing',
                },
                {
                  id: 'd',
                  label: 'Only if x and y reside on the exact same 64-byte cache line',
                  detail: 'False sharing causes the reordering',
                },
              ]}
              correctId="b"
              explanation="MESI keeps caches coherent once stores drain, but x86-TSO allows each core to buffer its store (x ← 1 on Core 0, y ← 1 on Core 1) while executing the subsequent load to a different address immediately. Both cores read 0 from coherent L3 before either store drains. This exact hardware behavior is why Linux wait queues require smp_mb() (as we will simulate live in Section 5.3.2)!"
            />
          ),
          terms: ['Dekker litmus test', 'x86-TSO', 'Store-Load reordering', 'smp_mb()'],
          notes: (
            <p>
              If you run this 4-instruction test in a loop on any modern x86-64 laptop, you will observe{' '}
              <code>r1 == 0 &amp;&amp; r2 == 0</code> thousands of times per second! Adding{' '}
              <code>smp_mb()</code> (or <code>memory_order_seq_cst</code>) between the store and load on both cores
              eliminates it completely.
            </p>
          ),
        },
      ],
    },
  ],
};
