import type { Topic } from '@/types/content';
import { Callout } from '@/components/Callout';
import {
  CheckQuestion,
  CodeWalkthrough,
  Derivation,
  Fragment,
  SequenceDiagram,
} from '@/primitives';
import { ContentionThroughputLab } from './labs/ContentionThroughputLab';

function FutexArchitectureSvg() {
  return (
    <svg
      viewBox="0 0 840 236"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 840, margin: '0 auto' }}
      role="img"
      aria-label="Comparison of spinlock busy-waiting, pure kernel mutex syscalls, and Linux futex fast userspace path with kernel sleep queue fallback"
    >
      <defs>
        <marker id="futex-arr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--accent)" />
        </marker>
        <marker id="futex-ok" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--ok)" />
        </marker>
        <marker id="futex-warn" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--warn)" />
        </marker>
      </defs>

      {/* Panel 1: Spinlock */}
      <rect x="16" y="14" width="244" height="208" rx="10" fill="var(--bg-elevated)" stroke="var(--border-strong)" strokeWidth="1.5" />
      <text x="138" y="36" textAnchor="middle" fontSize="12" fontWeight="700" fill="var(--text)">
        1. Pure Spinlock
      </text>
      <text x="138" y="53" textAnchor="middle" fontSize="10" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        Userspace CAS loop (~10 ns uncontended)
      </text>
      <rect x="34" y="68" width="208" height="44" rx="6" fill="var(--ok-soft)" stroke="var(--ok-border)" />
      <text x="138" y="87" textAnchor="middle" fontSize="10.5" fontWeight="700" fill="var(--ok)">
        No syscall on acquire/release
      </text>
      <text x="138" y="103" textAnchor="middle" fontSize="9.5" fill="var(--text-secondary)">
        Best when hold &lt; 1 us &amp; cores idle
      </text>
      <rect x="34" y="124" width="208" height="82" rx="6" fill="var(--danger-soft)" stroke="var(--danger-border)" />
      <text x="138" y="145" textAnchor="middle" fontSize="10.5" fontWeight="700" fill="var(--danger)">
        Preemption Trap (100% CPU burn)
      </text>
      <text x="138" y="163" textAnchor="middle" fontSize="9.5" fill="var(--text-secondary)">
        If OS preempts holder, waiters burn
      </text>
      <text x="138" y="178" textAnchor="middle" fontSize="9.5" fill="var(--text-secondary)">
        full scheduler quanta spinning for a
      </text>
      <text x="138" y="193" textAnchor="middle" fontSize="9.5" fill="var(--text-secondary)">
        thread that is not even on a CPU!
      </text>

      {/* Panel 2: Pure Kernel Lock */}
      <rect x="278" y="14" width="224" height="208" rx="10" fill="var(--bg-elevated)" stroke="var(--border-strong)" strokeWidth="1.5" />
      <text x="390" y="36" textAnchor="middle" fontSize="12" fontWeight="700" fill="var(--text)">
        2. Naive Kernel Lock
      </text>
      <text x="390" y="53" textAnchor="middle" fontSize="10" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        Syscall on every lock/unlock
      </text>
      <rect x="296" y="68" width="188" height="60" rx="6" fill="var(--warn-soft)" stroke="var(--warn-border)" />
      <text x="390" y="88" textAnchor="middle" fontSize="10.5" fontWeight="700" fill="var(--warn)">
        Uncontended Syscall Tax
      </text>
      <text x="390" y="104" textAnchor="middle" fontSize="9.5" fill="var(--text-secondary)">
        Trap + ring-0 switch + KPTI
      </text>
      <text x="390" y="119" textAnchor="middle" fontSize="9.5" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        ~300–1,000 ns even with 0 waiters
      </text>
      <rect x="296" y="140" width="188" height="66" rx="6" fill="var(--bg-subtle)" stroke="var(--border)" />
      <text x="390" y="160" textAnchor="middle" fontSize="10.5" fontWeight="700" fill="var(--text)">
        Safe under long waits
      </text>
      <text x="390" y="177" textAnchor="middle" fontSize="9.5" fill="var(--text-secondary)">
        OS deschedules blocked thread;
      </text>
      <text x="390" y="192" textAnchor="middle" fontSize="9.5" fill="var(--text-secondary)">
        CPU runs other work instead.
      </text>

      {/* Panel 3: Hybrid Futex */}
      <rect x="520" y="14" width="304" height="208" rx="10" fill="var(--bg-elevated)" stroke="var(--accent)" strokeWidth="1.8" />
      <text x="672" y="36" textAnchor="middle" fontSize="12" fontWeight="700" fill="var(--accent)">
        3. Hybrid Futex (Linux sys_futex)
      </text>
      <text x="672" y="53" textAnchor="middle" fontSize="10" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        32-bit state word: 0=free, 1=locked, 2=contended
      </text>

      <rect x="538" y="66" width="268" height="54" rx="6" fill="var(--ok-soft)" stroke="var(--ok)" strokeWidth="1.4" />
      <text x="672" y="85" textAnchor="middle" fontSize="10.5" fontWeight="700" fill="var(--ok)">
        Fast Path (Userspace): CAS(0 → 1)
      </text>
      <text x="672" y="102" textAnchor="middle" fontSize="9.5" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        0 syscalls · ~10 ns · unlock CAS(1 → 0)
      </text>

      <line x1="672" y1="120" x2="672" y2="142" stroke="var(--warn)" strokeWidth="1.8" markerEnd="url(#futex-warn)" />
      <text x="682" y="135" fontSize="9" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--warn)">
        if CAS fails → set state=2
      </text>

      <rect x="538" y="146" width="268" height="60" rx="6" fill="var(--accent-soft)" stroke="var(--accent-border)" />
      <text x="672" y="165" textAnchor="middle" fontSize="10.5" fontWeight="700" fill="var(--accent)">
        Slow Path (Kernel): futex(FUTEX_WAIT)
      </text>
      <text x="672" y="182" textAnchor="middle" fontSize="9.5" fill="var(--text-secondary)">
        Kernel re-checks *uaddr == 2 under hash-bucket
      </text>
      <text x="672" y="197" textAnchor="middle" fontSize="9.5" fill="var(--text-secondary)">
        lock (no lost wakeup!) → parks thread; unlocker calls WAKE
      </text>
    </svg>
  );
}

function DeadlockAndPriorityInversionSvg() {
  return (
    <svg
      viewBox="0 0 840 232"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 840, margin: '0 auto' }}
      role="img"
      aria-label="Left: AB-BA circular deadlock when composing two locks in opposite order. Right: Three-thread priority inversion timeline from Mars Pathfinder and Priority Inheritance fix"
    >
      <defs>
        <marker id="dl-red" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--danger)" />
        </marker>
        <marker id="dl-ok" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--ok)" />
        </marker>
      </defs>

      {/* Left: Non-Composable Locks AB-BA Deadlock */}
      <rect x="14" y="12" width="384" height="208" rx="10" fill="var(--bg-elevated)" stroke="var(--danger-border)" strokeWidth="1.6" />
      <text x="206" y="34" textAnchor="middle" fontSize="12" fontWeight="700" fill="var(--danger)">
        Why Locks Don’t Compose: AB–BA Circular Wait
      </text>
      <text x="206" y="51" textAnchor="middle" fontSize="9.8" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        T1: transfer(A, B) || T2: transfer(B, A)
      </text>

      <rect x="34" y="72" width="120" height="44" rx="7" fill="var(--accent-soft)" stroke="var(--accent-border)" />
      <text x="94" y="91" textAnchor="middle" fontSize="11" fontWeight="700" fill="var(--accent)">
        Thread T1
      </text>
      <text x="94" y="106" textAnchor="middle" fontSize="9.5" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        holds Lock(A)
      </text>

      <rect x="258" y="72" width="120" height="44" rx="7" fill="var(--purple-soft)" stroke="var(--purple-border)" />
      <text x="318" y="91" textAnchor="middle" fontSize="11" fontWeight="700" fill="var(--purple)">
        Thread T2
      </text>
      <text x="318" y="106" textAnchor="middle" fontSize="9.5" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        holds Lock(B)
      </text>

      <path d="M 154 84 L 254 84" fill="none" stroke="var(--danger)" strokeWidth="2" markerEnd="url(#dl-red)" />
      <text x="206" y="78" textAnchor="middle" fontSize="9.2" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--danger)">
        waits for Lock(B)
      </text>

      <path d="M 258 106 L 158 106" fill="none" stroke="var(--danger)" strokeWidth="2" markerEnd="url(#dl-red)" />
      <text x="206" y="122" textAnchor="middle" fontSize="9.2" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--danger)">
        waits for Lock(A)
      </text>

      <rect x="34" y="140" width="344" height="64" rx="6" fill="var(--ok-soft)" stroke="var(--ok-border)" />
      <text x="206" y="159" textAnchor="middle" fontSize="10.5" fontWeight="700" fill="var(--ok)">
        Fix: Break Circular Wait via Total Lock Order
      </text>
      <text x="206" y="176" textAnchor="middle" fontSize="9.5" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        Always acquire min(&amp;A, &amp;B) before max(&amp;A, &amp;B)
      </text>
      <text x="206" y="192" textAnchor="middle" fontSize="9.5" fill="var(--text-secondary)">
        (or C++17 std::scoped_lock(A, B) deadlock-free multi-lock)
      </text>

      {/* Right: Unbounded Priority Inversion */}
      <rect x="414" y="12" width="412" height="208" rx="10" fill="var(--bg-elevated)" stroke="var(--warn-border)" strokeWidth="1.6" />
      <text x="620" y="34" textAnchor="middle" fontSize="12" fontWeight="700" fill="var(--warn)">
        Unbounded Priority Inversion (Mars Pathfinder 1997)
      </text>
      <text x="620" y="51" textAnchor="middle" fontSize="9.8" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        Low holds mutex M · Medium preempts Low · High starves!
      </text>

      {/* Timeline rows */}
      <text x="430" y="84" fontSize="10.5" fontWeight="700" fill="var(--danger)">
        High (H)
      </text>
      <line x1="494" y1="80" x2="806" y2="80" stroke="var(--border)" strokeWidth="1.5" />
      <rect x="572" y="70" width="150" height="20" rx="4" fill="var(--danger-soft)" stroke="var(--danger)" />
      <text x="647" y="84" textAnchor="middle" fontSize="9.2" fontWeight="700" fill="var(--danger)">
        Blocked on M (starves!)
      </text>

      <text x="430" y="122" fontSize="10.5" fontWeight="700" fill="var(--warn)">
        Med (M)
      </text>
      <line x1="494" y1="118" x2="806" y2="118" stroke="var(--border)" strokeWidth="1.5" />
      <rect x="602" y="108" width="120" height="20" rx="4" fill="var(--warn-soft)" stroke="var(--warn)" />
      <text x="662" y="122" textAnchor="middle" fontSize="9.2" fontWeight="700" fill="var(--warn)">
        Preempts Low!
      </text>

      <text x="430" y="160" fontSize="10.5" fontWeight="700" fill="var(--accent)">
        Low (L)
      </text>
      <line x1="494" y1="156" x2="806" y2="156" stroke="var(--border)" strokeWidth="1.5" />
      <rect x="498" y="146" width="74" height="20" rx="4" fill="var(--accent-soft)" stroke="var(--accent)" />
      <text x="535" y="160" textAnchor="middle" fontSize="9.2" fontWeight="700" fill="var(--accent)">
        Locks M
      </text>
      <rect x="722" y="146" width="70" height="20" rx="4" fill="var(--ok-soft)" stroke="var(--ok)" />
      <text x="757" y="160" textAnchor="middle" fontSize="9.2" fontWeight="700" fill="var(--ok)">
        Unlocks M
      </text>

      <rect x="430" y="178" width="380" height="28" rx="6" fill="var(--ok-soft)" stroke="var(--ok-border)" />
      <text x="620" y="196" textAnchor="middle" fontSize="9.8" fontWeight="700" fill="var(--ok)">
        Fix: Priority Inheritance (PI) temporarily boosts Low → priority(High)
      </text>
    </svg>
  );
}

function MesiTasVsTtasSvg() {
  return (
    <svg
      viewBox="0 0 840 226"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 840, margin: '0 auto' }}
      role="img"
      aria-label="MESI cache coherence comparison between Test-and-Set RFO storms and Test-and-Test-and-Set local Shared spinning"
    >
      {/* Left: TAS Storm */}
      <rect x="16" y="14" width="394" height="198" rx="10" fill="var(--bg-elevated)" stroke="var(--danger-border)" strokeWidth="1.6" />
      <text x="213" y="36" textAnchor="middle" fontSize="12" fontWeight="700" fill="var(--danger)">
        Naive TAS: while (xchg(&amp;lock, 1) == 1)
      </text>
      <text x="213" y="53" textAnchor="middle" fontSize="9.8" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        Every spin iteration is a WRITE → demands MESI Exclusive!
      </text>

      {[
        { core: 'Core 0 (Holder)', state: 'M → I', desc: 'RFOs steal lock line away!', tone: 'warn' },
        { core: 'Core 1 (Spinner)', state: 'I → M', desc: 'Fires RFO + invalidates all', tone: 'danger' },
        { core: 'Core 2 (Spinner)', state: 'I → M', desc: 'Fires RFO + invalidates Core 1', tone: 'danger' },
        { core: 'Core 3 (Spinner)', state: 'I → M', desc: 'Coherence bus 100% saturated', tone: 'danger' },
      ].map((c, idx) => (
        <g key={c.core} transform={`translate(34, ${68 + idx * 34})`}>
          <rect
            x="0"
            y="0"
            width="358"
            height="28"
            rx="5"
            fill={c.tone === 'warn' ? 'var(--warn-soft)' : 'var(--danger-soft)'}
            stroke={c.tone === 'warn' ? 'var(--warn-border)' : 'var(--danger-border)'}
          />
          <text x="10" y="18" fontSize="10.2" fontWeight="700" fill="var(--text)">
            {c.core}
          </text>
          <text x="130" y="18" fontSize="10" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--danger)">
            [{c.state}]
          </text>
          <text x="195" y="18" fontSize="9.6" fill="var(--text-secondary)">
            {c.desc}
          </text>
        </g>
      ))}

      {/* Right: TTAS + Backoff */}
      <rect x="430" y="14" width="394" height="198" rx="10" fill="var(--bg-elevated)" stroke="var(--ok-border)" strokeWidth="1.6" />
      <text x="627" y="36" textAnchor="middle" fontSize="12" fontWeight="700" fill="var(--ok)">
        TTAS + Backoff: Spin on Read, Write Once
      </text>
      <text x="627" y="53" textAnchor="middle" fontSize="9.8" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        while (load(&amp;lock) == 1) pause(); then try xchg()
      </text>

      {[
        { core: 'Core 0 (Holder)', state: 'S (Shared)', desc: 'Runs critical section undisturbed', tone: 'ok' },
        { core: 'Core 1 (Spinner)', state: 'S (Shared)', desc: 'Hits own L1 cache (0 RFOs!)', tone: 'ok' },
        { core: 'Core 2 (Spinner)', state: 'S (Shared)', desc: 'Hits own L1 cache (0 RFOs!)', tone: 'ok' },
        { core: 'On Unlock', state: '1 Burst', desc: 'Staggered backoff avoids herd', tone: 'accent' },
      ].map((c, idx) => (
        <g key={c.core} transform={`translate(448, ${68 + idx * 34})`}>
          <rect
            x="0"
            y="0"
            width="358"
            height="28"
            rx="5"
            fill={c.tone === 'accent' ? 'var(--accent-soft)' : 'var(--ok-soft)'}
            stroke={c.tone === 'accent' ? 'var(--accent-border)' : 'var(--ok-border)'}
          />
          <text x="10" y="18" fontSize="10.2" fontWeight="700" fill="var(--text)">
            {c.core}
          </text>
          <text
            x="130"
            y="18"
            fontSize="10"
            fontWeight="700"
            fontFamily="var(--font-mono)"
            fill={c.tone === 'accent' ? 'var(--accent)' : 'var(--ok)'}
          >
            [{c.state}]
          </text>
          <text x="206" y="18" fontSize="9.6" fill="var(--text-secondary)">
            {c.desc}
          </text>
        </g>
      ))}
    </svg>
  );
}

function FalseSharingAndConvoySvg() {
  return (
    <svg
      viewBox="0 0 840 232"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 840, margin: '0 auto' }}
      role="img"
      aria-label="Top: False sharing inside a 64-byte cache line between counter[0] and counter[1] versus alignas(64) padding. Bottom: Lock convoying under OS preemption"
    >
      {/* Top: False Sharing */}
      <rect x="16" y="12" width="808" height="114" rx="10" fill="var(--bg-elevated)" stroke="var(--border-strong)" strokeWidth="1.5" />
      <text x="32" y="32" fontSize="11.5" fontWeight="700" fill="var(--danger)">
        False Sharing: Disjoint Variables, Same 64-Byte Cache Line (0x1000..0x103F)
      </text>

      {/* Left: Packed 64B line */}
      <rect x="32" y="42" width="380" height="72" rx="6" fill="var(--danger-soft)" stroke="var(--danger-border)" />
      <text x="44" y="58" fontSize="10" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
        uint64_t counters[8]; // 8 × 8 B = 1 cache line!
      </text>
      <g transform="translate(44, 66)">
        <rect x="0" y="0" width="84" height="36" rx="4" fill="var(--bg-elevated)" stroke="var(--accent)" strokeWidth="1.5" />
        <text x="42" y="16" textAnchor="middle" fontSize="9.8" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--accent)">
          c[0] +0x00
        </text>
        <text x="42" y="30" textAnchor="middle" fontSize="8.8" fill="var(--text-muted)">
          Core 0 writes
        </text>

        <rect x="90" y="0" width="84" height="36" rx="4" fill="var(--bg-elevated)" stroke="var(--purple)" strokeWidth="1.5" />
        <text x="132" y="16" textAnchor="middle" fontSize="9.8" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--purple)">
          c[1] +0x08
        </text>
        <text x="132" y="30" textAnchor="middle" fontSize="8.8" fill="var(--text-muted)">
          Core 1 writes
        </text>

        <rect x="180" y="0" width="174" height="36" rx="4" fill="var(--bg-subtle)" stroke="var(--border)" />
        <text x="267" y="16" textAnchor="middle" fontSize="9.5" fontFamily="var(--font-mono)" fill="var(--danger)">
          c[2..7] (+0x10..+0x3F)
        </text>
        <text x="267" y="30" textAnchor="middle" fontSize="8.8" fill="var(--danger)">
          M ↔ I ping-pong every write!
        </text>
      </g>

      {/* Right: Padded 64B lines */}
      <rect x="430" y="42" width="378" height="72" rx="6" fill="var(--ok-soft)" stroke="var(--ok-border)" />
      <text x="442" y="58" fontSize="10" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--ok)">
        struct alignas(64) Slot &#123; atomic&lt;uint64_t&gt; v; &#125;;
      </text>
      <g transform="translate(442, 66)">
        <rect x="0" y="0" width="170" height="36" rx="4" fill="var(--bg-elevated)" stroke="var(--ok)" strokeWidth="1.4" />
        <text x="85" y="16" textAnchor="middle" fontSize="9.8" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
          Line 0 (0x1000..0x103F)
        </text>
        <text x="85" y="30" textAnchor="middle" fontSize="8.8" fill="var(--ok)">
          Core 0 owns exclusively (M)
        </text>

        <rect x="182" y="0" width="172" height="36" rx="4" fill="var(--bg-elevated)" stroke="var(--ok)" strokeWidth="1.4" />
        <text x="268" y="16" textAnchor="middle" fontSize="9.8" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
          Line 1 (0x1040..0x107F)
        </text>
        <text x="268" y="30" textAnchor="middle" fontSize="8.8" fill="var(--ok)">
          Core 1 owns exclusively (M)
        </text>
      </g>

      {/* Bottom: Lock Convoying */}
      <rect x="16" y="138" width="808" height="82" rx="10" fill="var(--bg-elevated)" stroke="var(--warn-border)" strokeWidth="1.5" />
      <text x="32" y="158" fontSize="11.5" fontWeight="700" fill="var(--warn)">
        Lock Convoying: Preempting a Lock Holder Cascades Into Serial Context-Switch Stalls
      </text>
      {[
        { title: '1. T0 Preempted', body: 'OS quantum expires mid-CS', tone: 'warn' },
        { title: '2. Waiters Pile Up', body: 'T1..T7 block on futex queue', tone: 'danger' },
        { title: '3. T0 Unlocks + Sleeps', body: 'Wakes T1; T1 runs only 1 CS', tone: 'warn' },
        { title: '4. Convoy Repeats', body: 'Throughput drops to 1/context-switch', tone: 'danger' },
      ].map((step, idx) => (
        <g key={step.title} transform={`translate(${32 + idx * 196}, 168)`}>
          <rect
            x="0"
            y="0"
            width="184"
            height="42"
            rx="5"
            fill={step.tone === 'warn' ? 'var(--warn-soft)' : 'var(--danger-soft)'}
            stroke={step.tone === 'warn' ? 'var(--warn-border)' : 'var(--danger-border)'}
          />
          <text x="92" y="16" textAnchor="middle" fontSize="10" fontWeight="700" fill="var(--text)">
            {step.title}
          </text>
          <text x="92" y="32" textAnchor="middle" fontSize="9" fill="var(--text-secondary)">
            {step.body}
          </text>
        </g>
      ))}
    </svg>
  );
}

function LockGranularitySvg() {
  return (
    <svg
      viewBox="0 0 840 220"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 840, margin: '0 auto' }}
      role="img"
      aria-label="Lock granularity spectrum from single coarse lock to striped hash buckets and fine-grained hand-over-hand list coupling"
    >
      {/* 1. Coarse Lock */}
      <rect x="16" y="14" width="248" height="192" rx="10" fill="var(--bg-elevated)" stroke="var(--border-strong)" strokeWidth="1.5" />
      <text x="140" y="36" textAnchor="middle" fontSize="12" fontWeight="700" fill="var(--text)">
        1. Coarse Global Lock
      </text>
      <text x="140" y="53" textAnchor="middle" fontSize="9.8" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        1 mutex guards entire structure
      </text>
      <rect x="86" y="68" width="108" height="28" rx="6" fill="var(--danger-soft)" stroke="var(--danger)" strokeWidth="1.5" />
      <text x="140" y="86" textAnchor="middle" fontSize="10.5" fontWeight="700" fill="var(--danger)">
        Global Mutex M
      </text>
      <rect x="34" y="110" width="212" height="52" rx="6" fill="var(--bg-subtle)" stroke="var(--border)" />
      <text x="140" y="130" textAnchor="middle" fontSize="10" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        Buckets [0 .. 15]
      </text>
      <text x="140" y="149" textAnchor="middle" fontSize="9.5" fill="var(--text-muted)">
        Disjoint keys still serialize!
      </text>
      <text x="140" y="188" textAnchor="middle" fontSize="9.8" fontWeight="600" fill="var(--ok)">
        + Zero deadlock risk · O(1) resize()
      </text>

      {/* 2. Striped / Sharded */}
      <rect x="282" y="14" width="268" height="192" rx="10" fill="var(--bg-elevated)" stroke="var(--accent)" strokeWidth="1.7" />
      <text x="416" y="36" textAnchor="middle" fontSize="12" fontWeight="700" fill="var(--accent)">
        2. Lock Striping / Sharding
      </text>
      <text x="416" y="53" textAnchor="middle" fontSize="9.8" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        K padded locks: shard = hash(key) % K
      </text>
      {[0, 1, 2, 3].map((k) => (
        <g key={k} transform={`translate(${298 + k * 60}, 68)`}>
          <rect x="0" y="0" width="54" height="28" rx="5" fill="var(--accent-soft)" stroke="var(--accent-border)" />
          <text x="27" y="18" textAnchor="middle" fontSize="9.8" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--accent)">
            M[{k}]
          </text>
          <rect x="0" y="38" width="54" height="54" rx="5" fill="var(--bg-subtle)" stroke="var(--border)" />
          <text x="27" y="61" textAnchor="middle" fontSize="9.2" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
            B[{k}..]
          </text>
          <text x="27" y="79" textAnchor="middle" fontSize="8.5" fill="var(--ok)">
            64B pad
          </text>
        </g>
      ))}
      <text x="416" y="188" textAnchor="middle" fontSize="9.8" fontWeight="600" fill="var(--text-secondary)">
        Cuts alpha Kx · resize() locks M[0..K-1] in order
      </text>

      {/* 3. Hand-over-Hand (Lock Coupling) */}
      <rect x="568" y="14" width="256" height="192" rx="10" fill="var(--bg-elevated)" stroke="var(--purple)" strokeWidth="1.6" />
      <text x="696" y="36" textAnchor="middle" fontSize="12" fontWeight="700" fill="var(--purple)">
        3. Hand-over-Hand (Coupling)
      </text>
      <text x="696" y="53" textAnchor="middle" fontSize="9.8" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        1 mutex per node · lock(next) then unlock(curr)
      </text>
      {[
        { lbl: 'Head', lock: 'Unlocked', tone: 'muted' },
        { lbl: 'Node A', lock: 'Hold', tone: 'ok' },
        { lbl: 'Node B', lock: 'Acq', tone: 'purple' },
      ].map((n, idx) => (
        <g key={n.lbl} transform={`translate(${584 + idx * 78}, 74)`}>
          <rect
            x="0"
            y="0"
            width="66"
            height="68"
            rx="6"
            fill={n.tone === 'ok' ? 'var(--ok-soft)' : n.tone === 'purple' ? 'var(--purple-soft)' : 'var(--bg-subtle)'}
            stroke={n.tone === 'ok' ? 'var(--ok)' : n.tone === 'purple' ? 'var(--purple)' : 'var(--border)'}
          />
          <text x="33" y="24" textAnchor="middle" fontSize="10.2" fontWeight="700" fill="var(--text)">
            {n.lbl}
          </text>
          <text x="33" y="46" textAnchor="middle" fontSize="9.2" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
            {n.lock}
          </text>
        </g>
      ))}
      <text x="696" y="168" textAnchor="middle" fontSize="9.5" fill="var(--text-secondary)">
        No global bottleneck, but every hop
      </text>
      <text x="696" y="186" textAnchor="middle" fontSize="9.5" fontWeight="600" fill="var(--warn)">
        pays an atomic RMW + pointer chase
      </text>
    </svg>
  );
}

const MESA_CONDVAR_CODE = `// Bounded 1-slot buffer with POSIX Mutex + Condition Variable
pthread_mutex_t mu = PTHREAD_MUTEX_INITIALIZER;
pthread_cond_t  cv = PTHREAD_COND_INITIALIZER;
bool ready = false;
int  payload = 0;

void consumer_wait(void) {
    pthread_mutex_lock(&mu);
    while (!ready) {               // MUST be while(), NEVER if()!
        pthread_cond_wait(&cv, &mu); // atomically unlocks mu & sleeps
    }
    consume(payload);
    ready = false;
    pthread_mutex_unlock(&mu);
}

void producer_signal(int val) {
    pthread_mutex_lock(&mu);
    payload = val;
    ready = true;
    pthread_cond_signal(&cv);      // wake >= 1 waiter (signal is a hint)
    pthread_mutex_unlock(&mu);
}`;

export const blockingLocksAndContentionPhysicsTopic: Topic = {
  id: 'blocking-locks-and-contention-physics',
  number: '3.1',
  title: 'Blocking Primitives, Contention Collapse & Granularity',
  summary:
    'How spinlocks, futexes, RW-locks, Mesa condition variables, and deadlock discipline behave—and why MESI coherence storms, false sharing, and Gunther’s Universal Scalability Law throttle naive locks.',
  status: 'ready',
  sections: [
    {
      id: 'blocking-primitives-and-deadlock',
      number: '3.1.1',
      title: 'Mutexes, RW-Locks, Condition Variables & Deadlock Discipline',
      depth: 'concept',
      summary:
        'Spinning vs. kernel blocking (futexes), readers-writer starvation, Mesa condition variable invariants, Coffman deadlock conditions, non-composable locks, and Priority Inheritance.',
      prerequisites: ['Ch 1: Critical Section & RMW Atomics', 'Ch 2: Acquire/Release Happens-Before'],
      terms: [
        'Spinlock',
        'Blocking Mutex',
        'Futex',
        'Readers-Writer Lock',
        'Writer Starvation',
        'Condition Variable',
        'Mesa Semantics',
        'Spurious Wakeup',
        'Semaphore',
        'Cyclic Barrier',
        'Coffman Deadlock Conditions',
        'Priority Inversion',
      ],
      slides: [
        {
          id: 'mutex-vs-spinlock-futex',
          title: 'Spinning vs. Sleeping: Spinlocks, Blocking Mutexes & Futexes',
          subtitle: 'Why production mutexes combine a 10 ns userspace CAS fast-path with an OS wait queue slow-path',
          tag: 'Primitives',
          fragments: 3,
          takeaway:
            'A futex pays zero syscalls when uncontended and sleeps in the kernel only on contention—avoiding both pure spinlock CPU burn and naive syscall overhead.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
              <FutexArchitectureSvg />
              <div className="lab-grid-3">
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box">
                    <h4 className="panel-box-title" style={{ color: 'var(--ok)' }}>1. Uncontended Fast Path</h4>
                    <p style={{ margin: 0, fontSize: '0.84rem', color: 'var(--text-secondary)' }}>
                      Thread executes <code>CAS(state, 0, 1)</code> with <code>acquire</code> ordering in userspace. Zero kernel transitions (~10 ns).
                    </p>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box">
                    <h4 className="panel-box-title" style={{ color: 'var(--warn)' }}>2. Contended Slow Path</h4>
                    <p style={{ margin: 0, fontSize: '0.84rem', color: 'var(--text-secondary)' }}>
                      If state != 0, contender marks state = 2 (waiters present) and calls <code>futex(FUTEX_WAIT)</code> to yield its CPU core.
                    </p>
                  </div>
                </Fragment>
                <Fragment index={3} focusMode="highlight">
                  <div className="panel-box">
                    <h4 className="panel-box-title" style={{ color: 'var(--accent)' }}>3. Atomic Kernel Recheck</h4>
                    <p style={{ margin: 0, fontSize: '0.84rem', color: 'var(--text-secondary)' }}>
                      The kernel checks <code>*uaddr == 2</code> under a wait-queue bucket lock before sleeping, closing the race between failed CAS and unlock.
                    </p>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                Chapter 1 showed how a single atomic read-modify-write (RMW) builds a mutually exclusive lock in one word.
                In user space, however, pure <strong>spinlocks</strong> have a fatal flaw: if the OS scheduler preempts the lock
                holder—or if more threads run than physical cores exist (oversubscription)—every waiting thread burns 100% of its
                CPU quantum polling memory until the holder is scheduled again.
              </p>
              <Callout kind="invariant" title="Principle vs. Runtime Implementation: Hybrid Blocking">
                The abstract principle is <strong>adaptive/hybrid blocking</strong>: optimize for the common uncontended case in
                userspace memory, and involve the OS scheduler only to park threads when contention actually occurs. On Linux,
                this is implemented by <strong>futex</strong> (Fast Userspace Mutex, Franke, Russell &amp; Kirkwood 2002); Windows
                implements the same idea via <code>SRWLOCK</code> / <code>WaitOnAddress</code>, and macOS via <code>os_unfair_lock</code> / <code>ulock</code>.
              </Callout>
              <Callout kind="production" title="Adaptive Spinning in glibc & Rust parking_lot">
                <code>PTHREAD_MUTEX_ADAPTIVE_NP</code> spins briefly (~hundreds of iterations) before calling <code>FUTEX_WAIT</code>,
                amortizing the ~1–2 µs context-switch latency when critical sections are sub-microsecond. Rust’s <code>parking_lot::Mutex</code>
                shrinks the entire lock word to 1 byte by storing wait queues in a global address-hashed parking table.
              </Callout>
            </>
          ),
          terms: ['Spinlock', 'Blocking Mutex', 'Futex'],
          references: [
            {
              label: 'Fuss, Futexes and Furwocks: Fast Userlevel Locking in Linux',
              authors: 'Franke, Russell, Kirkwood',
              venue: 'Ottawa Linux Symposium (OLS)',
              year: 2002,
            },
          ],
        },
        {
          id: 'rwlock-and-writer-starvation',
          title: 'Readers–Writer Locks & The Writer Starvation Trap',
          subtitle: 'Allowing concurrent shared readers introduces an asymmetric fairness hazard for writers',
          tag: 'Fairness',
          takeaway:
            'A reader-preferring RWLock satisfies deadlock-freedom yet violates starvation-freedom for writers whenever read leases overlap.',
          visual: (
            <SequenceDiagram
              title="Reader-Preferring RWLock Starving a Waiting Writer"
              actors={[
                { id: 'r1', label: 'Reader R1', sublabel: 'read_lock()' },
                { id: 'r2', label: 'Reader R2', sublabel: 'read_lock()' },
                { id: 'rw', label: 'RWLock State', sublabel: 'readers=0, writer=0' },
                { id: 'w1', label: 'Writer W1', sublabel: 'write_lock()' },
              ]}
              steps={[
                {
                  from: 'r1',
                  to: 'rw',
                  label: 'R1 acquires shared read',
                  detail: 'readers increments 0 → 1; R1 enters critical section without waiting.',
                  cost: 'readers = 1',
                },
                {
                  from: 'w1',
                  to: 'rw',
                  label: 'W1 requests exclusive write',
                  detail: 'W1 sees readers == 1, so W1 must block until readers drains to 0.',
                  cost: 'W1 blocked',
                  kind: 'fault',
                },
                {
                  from: 'r2',
                  to: 'rw',
                  label: 'R2 arrives and barges ahead!',
                  detail: 'Under reader-preference, R2 checks writer_active == 0 and increments readers 1 → 2, bypassing waiting W1.',
                  cost: 'readers = 2',
                  kind: 'fault',
                },
                {
                  from: 'r1',
                  to: 'rw',
                  label: 'R1 unlocks, but R2 keeps readers > 0',
                  detail: 'readers drops 2 → 1 (still non-zero). W1 remains starved as long as overlapping readers arrive!',
                  cost: 'readers = 1',
                  kind: 'fault',
                },
                {
                  from: 'w1',
                  to: 'rw',
                  label: 'Phase-Fair / Writer-Preferring Fix',
                  detail: 'Setting a writer_waiting bit blocks NEW readers (R3) until W1 completes, then releases waiting readers as one batch.',
                  cost: 'writer_waiting=1',
                  kind: 'return',
                },
              ]}
            />
          ),
          notes: (
            <>
              <p>
                A <strong>Readers–Writer (RW) Lock</strong> permits either multiple concurrent readers (<code>shared</code> mode)
                or one exclusive writer (<code>exclusive</code> mode). Because multiple readers do not mutate shared state,
                allowing them to overlap appears purely beneficial—until a continuous stream of overlapping read requests keeps
                the active reader count strictly positive, causing <strong>writer starvation</strong>.
              </p>
              <Callout kind="pitfall" title="Hidden Cost: Shared Cache-Line Bouncing on Read Lock">
                Even on a 100% read workload with zero writers, a naive single-counter RW-lock requires every reader to perform
                an atomic RMW (<code>fetch_add(1)</code> on acquire, <code>fetch_sub(1)</code> on release) on the <em>exact same
                cache line</em>—destroying multi-core read scaling (Section 3.1.2). For read-dominated state at 32+ cores, prefer
                sharded RW-locks, Left–Right, or RCU (Topic 3.2).
              </Callout>
              <Callout kind="production" title="POSIX & Rust Defaults">
                Linux glibc <code>pthread_rwlock_t</code> defaults to reader-preference unless configured with{' '}
                <code>PTHREAD_RWLOCK_PREFER_WRITER_NONRECURSIVE_NP</code>. Rust’s <code>std::sync::RwLock</code> delegates to
                the OS (or futex queue on Linux 6.x-era glibc/std), whereas <code>parking_lot::RwLock</code> uses a phase-fair
                queueing flag that prevents writer starvation.
              </Callout>
            </>
          ),
          terms: ['Readers-Writer Lock', 'Writer Starvation'],
        },
        {
          id: 'condvar-mesa-vs-hoare',
          title: 'Condition Variables: Mesa Semantics, Spurious Wakeups & Lost Signals',
          subtitle: 'Why cond_wait() always sits inside a while (!predicate) loop—plus Semaphores and Cyclic Barriers',
          tag: 'Condition Sync',
          fragments: 2,
          takeaway:
            'Under Mesa semantics, a condition signal is only a hint: waiters must re-test the protected predicate in a while loop after re-acquiring the mutex.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
              <CodeWalkthrough
                title="Mesa Condition Variable Pattern (C / POSIX)"
                filename="condvar_mesa.c"
                language="c"
                code={MESA_CONDVAR_CODE}
                steps={[
                  {
                    title: 'Hold Mutex Before Testing Predicate',
                    lines: [8, 9],
                    tag: 'Invariant',
                    explanation:
                      'The state predicate (ready) must be protected by mu so producer updates and consumer checks cannot race into a lost wakeup.',
                  },
                  {
                    title: 'Always Loop with while (!ready)',
                    lines: [9, 10, 11],
                    tag: 'Mesa Rule',
                    explanation:
                      'Using if (!ready) is a classic bug! Between signal() and consumer_wait() re-acquiring mu, another thread can steal payload (resetting ready = false), or the OS can deliver a spurious wakeup.',
                  },
                  {
                    title: 'Atomic Unlock-and-Sleep',
                    lines: [10],
                    tag: 'Atomicity',
                    explanation:
                      'pthread_cond_wait(&cv, &mu) atomically unlocks mu and enqueues the thread on cv—preventing a signal from firing in a gap between unlock and sleep. On return, mu is locked again.',
                  },
                  {
                    title: 'Mutate State Before Signaling',
                    lines: [18, 19, 20, 21, 22],
                    tag: 'Producer',
                    explanation:
                      'Update payload and ready = true under mu, then call pthread_cond_signal (or broadcast if predicates differ). Calling signal without a state variable loses signals if no waiter is currently sleeping.',
                  },
                ]}
              />
              <div className="lab-grid-2">
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box" style={{ padding: '0.65rem 0.85rem' }}>
                    <h4 className="panel-box-title">Semaphore (Dijkstra 1965)</h4>
                    <p style={{ margin: 0, fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                      Carries an internal integer permit count (<code>P/wait</code> decrements, <code>V/post</code> increments). Unlike stateless condition variables, a <code>post()</code> before <code>wait()</code> is remembered!
                    </p>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box" style={{ padding: '0.65rem 0.85rem' }}>
                    <h4 className="panel-box-title">Cyclic Barrier (Sense-Reversing)</h4>
                    <p style={{ margin: 0, fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                      Blocks <code>N</code> threads until all arrive at phase <code>k</code>. Reusing a barrier across iterations requires flipping a per-generation <code>sense</code> boolean so fast threads in phase <code>k+1</code> cannot corrupt stragglers leaving phase <code>k</code>.
                    </p>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                <strong>Hoare semantics</strong> (1974) required the signaling thread to immediately hand the monitor lock and CPU
                directly to the woken waiter so the predicate stayed guaranteed true on wakeup—expensive and unscalable across
                multicore schedulers. Real systems (POSIX threads, C++ <code>std::condition_variable</code>, Rust <code>Condvar</code>,
                JVM <code>Object.wait</code>) implement <strong>Mesa semantics</strong> (Lampson &amp; Redell 1980): signaling merely
                moves a waiter to the runnable queue, where it competes for the mutex later.
              </p>
              <Callout kind="invariant" title="Three Reasons while (!pred) Is Mandatory">
                1. <strong>Intervening stealer:</strong> Another consumer acquires the mutex before the woken waiter runs and consumes the item.<br />
                2. <strong>Spurious wakeups:</strong> Kernel signal interruption or futex implementation trade-offs can return from <code>wait()</code> with no matching <code>signal()</code>.<br />
                3. <strong>Broadcast wakeups:</strong> Waking multiple threads waiting on slightly different predicates (e.g., variable-size allocations).
              </Callout>
            </>
          ),
          terms: ['Condition Variable', 'Mesa Semantics', 'Spurious Wakeup', 'Semaphore', 'Cyclic Barrier'],
          references: [
            {
              label: 'Experience with Processes and Monitors in Mesa',
              authors: 'Lampson, Redell',
              venue: 'Communications of the ACM (CACM)',
              year: 1980,
            },
            {
              label: 'Cooperating Sequential Processes (EWD-123)',
              authors: 'Dijkstra',
              venue: 'Technological University Eindhoven',
              year: 1965,
            },
          ],
        },
        {
          id: 'deadlock-composability-and-priority-inversion',
          title: 'Coffman Conditions, Composable Lock Hazards & Priority Inversion',
          subtitle: 'Why two individually correct locked objects still deadlock when combined—and how Mars Pathfinder froze',
          tag: 'Safety & Liveness',
          fragments: 3,
          takeaway:
            'Unlike linearizable lock-free objects (Ch 1), locks are NOT composable: combining two locks without a global acquisition order creates circular wait.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
              <DeadlockAndPriorityInversionSvg />
              <div className="lab-grid-3">
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box">
                    <h4 className="panel-box-title">Coffman’s 4 Necessary Conditions</h4>
                    <p style={{ margin: 0, fontSize: '0.82rem', color: 'var(--text-secondary)' }}>
                      Deadlock requires <strong>all four</strong> simultaneously: (1) Mutual Exclusion, (2) Hold-and-Wait, (3) No Preemption, and (4) Circular Wait. Break any one to prevent deadlock.
                    </p>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box">
                    <h4 className="panel-box-title" style={{ color: 'var(--danger)' }}>Non-Composability of Locks</h4>
                    <p style={{ margin: 0, fontSize: '0.82rem', color: 'var(--text-secondary)' }}>
                      If module X holds <code>L1</code> and calls user callback Y that acquires <code>L2</code>, while Y calls X, AB–BA deadlock arises even though X and Y are individually bug-free.
                    </p>
                  </div>
                </Fragment>
                <Fragment index={3} focusMode="highlight">
                  <div className="panel-box">
                    <h4 className="panel-box-title" style={{ color: 'var(--warn)' }}>Priority Inversion &amp; PI</h4>
                    <p style={{ margin: 0, fontSize: '0.82rem', color: 'var(--text-secondary)' }}>
                      Priority Inheritance (<code>PTHREAD_PRIO_INHERIT</code> / Linux <code>rt_mutex</code>) lends a blocked high-priority waiter’s priority to the lock holder until unlock.
                    </p>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                In Chapter 1, Herlihy &amp; Wing’s <strong>Locality Theorem</strong> proved that linearizable objects compose
                automatically. Locking violates that dream: encapsulating state behind a private mutex prevents callers from
                composing two atomic operations into one transaction without exposing locks—and exposing locks invites
                <strong>AB–BA circular wait</strong> whenever two threads lock in opposite orders.
              </p>
              <Callout kind="production" title="Incident: Mars Pathfinder Watchdog Resets (1997)">
                On Mars Pathfinder, a low-priority meteorological task held a VxWorks mutex on an information bus while a high-priority
                bus-management task waited on that mutex. Medium-priority communications tasks repeatedly preempted the low-priority
                holder, starving the high-priority bus manager until the hardware watchdog triggered full spacecraft resets. Enabling
                <strong>Priority Inheritance</strong> on the semaphore immediately eliminated the resets.
              </Callout>
              <Callout kind="invariant" title="Practical Lock-Ordering Rules">
                Establish a strict partial/total order over lock classes (verified dynamically by Linux <code>lockdep</code> or
                ThreadSanitizer’s lock-order graph), acquire multiple peer locks via deadlock-avoidance algorithms like{' '}
                <code>std::scoped_lock(a, b)</code> (try-and-back-off), and <strong>never invoke external callbacks while holding an internal mutex</strong>.
              </Callout>
            </>
          ),
          terms: ['Coffman Deadlock Conditions', 'Priority Inversion'],
          references: [
            {
              label: 'System Deadlocks',
              authors: 'Coffman, Elphick, Shoshani',
              venue: 'ACM Computing Surveys',
              year: 1971,
            },
            {
              label: 'Priority Inheritance Protocols: An Approach to Real-Time Synchronization',
              authors: 'Sha, Rajkumar, Lehoczky',
              venue: 'IEEE Transactions on Computers',
              year: 1990,
            },
          ],
        },
        {
          id: 'check-blocking-primitives-mesa',
          title: 'Diagnostic Check: Mesa Wakeups, Writer Starvation & Composability',
          subtitle: 'Predict → Observe → Explain',
          tag: 'Check',
          takeaway:
            'Under Mesa semantics, signal() is only a hint: always re-check the predicate inside while (!ready) after re-acquiring the mutex.',
          visual: (
            <CheckQuestion
              scenario={`pthread_mutex_lock(&mu);\nif (queue_empty(&q)) pthread_cond_wait(&cv, &mu);\nitem = pop(&q); // crash: null pointer dereference!`}
              prompt="Thread A runs the code above and crashes with an empty queue immediately after pthread_cond_wait returns. No spurious wakeup occurred, and the producer called pthread_cond_signal after pushing one item. What caused the failure?"
              options={[
                {
                  id: 'a',
                  label: 'pthread_cond_wait keeps mu locked while Thread A sleeps',
                  detail: 'Because the mutex stayed locked, the producer could not push cleanly and corrupted queue metadata.',
                },
                {
                  id: 'b',
                  label: 'Thread B grabbed mu first and popped the item under Mesa semantics',
                  detail: 'Signal only schedules Thread A; Thread B acquired mu before A resumed, leaving q empty when A entered pop.',
                },
                {
                  id: 'c',
                  label: 'pthread_cond_signal requires calling mutex_unlock before signal',
                  detail: 'Signaling while holding mu violates POSIX ordering and discards the wakeup before Thread A can inspect q.',
                },
                {
                  id: 'd',
                  label: 'Condition variables drop signals if the producer runs on another CPU',
                  detail: 'Cross-core cache coherence buffers hide ready = true unless Thread A spins with a barrier before waiting.',
                },
              ]}
              correctId="b"
              explanation="Under Mesa semantics, pthread_cond_signal() is only a scheduling hint: it wakes Thread A from cv, after which Thread A must re-compete for mu. Thread B acquired mu in the interim and drained the queue. Replacing if (queue_empty(&q)) with while (queue_empty(&q)) fixes both stolen conditions and spurious wakeups."
            />
          ),
          notes: (
            <>
              <p>
                <strong>Step-by-Step Trace of the Bug:</strong> Follow what happens right after the producer calls{' '}
                <code>pthread_cond_signal(&amp;cv)</code> under <strong>Mesa semantics</strong> (used by POSIX, C++,
                Rust, and Java): signaling does <em>not</em> pause the producer or hand the mutex directly to Thread A—it
                merely marks Thread A runnable. Before Thread A gets scheduled on a core and re-acquires <code>mu</code>,
                Thread B runs, acquires <code>mu</code>, pops the sole item, and unlocks. When Thread A finally wakes
                up inside <code>pthread_cond_wait()</code>, it already skipped the <code>if (queue_empty(&amp;q))</code>{' '}
                check and dereferences an empty queue!
              </p>
              <p>
                Replacing <code>if</code> with <code>while (queue_empty(&amp;q))</code> forces Thread A to re-test the
                predicate after re-acquiring <code>mu</code>, catching both stolen items and OS spurious wakeups. Note
                that Option C is a common myth: signaling while holding the mutex is completely valid (and often prevents
                destroying <code>cv</code> prematurely), though unlocking first or using wait-morphing avoids an
                immediate re-sleep.
              </p>
            </>
          ),
        },
      ],
    },
    {
      id: 'contention-physics-usl-and-granularity',
      number: '3.1.2',
      title: 'Cache Coherence Physics, Universal Scalability Law & Lock Granularity',
      depth: 'mechanism',
      summary:
        'Hardware MESI RFO storms in TAS vs. TTAS spinlocks, 64-byte false sharing, OS lock convoying, Gunther’s Universal Scalability Law (USL) retrograde scaling, and coarse-to-fine granularity.',
      prerequisites: ['3.1.1: Mutexes & Deadlock', 'Ch 2: Store Buffers & Cache Lines'],
      terms: [
        'MESI Coherence',
        'Read-For-Ownership (RFO)',
        'TTAS Spinlock',
        'Thundering Herd',
        'False Sharing',
        'Lock Convoying',
        'Universal Scalability Law (USL)',
        'Retrograde Scaling',
        'Lock Striping',
        'Hand-over-Hand Locking',
      ],
      slides: [
        {
          id: 'mesi-coherence-and-tas-storm',
          title: 'Why Naive Spinlocks Collapse: MESI Cache Coherence & RFO Storms',
          subtitle: 'Every failed atomic write steals the cache line in Modified state—even while the lock stays busy',
          tag: 'Hardware Physics',
          fragments: 3,
          takeaway:
            'Naive TAS spinlocks saturate the interconnect with RFO invalidations while spinning; TTAS polls locally in MESI Shared state until unlock.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
              <MesiTasVsTtasSvg />
              <div className="lab-grid-3">
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box">
                    <h4 className="panel-box-title">MESI Four States</h4>
                    <p style={{ margin: 0, fontSize: '0.82rem', color: 'var(--text-secondary)' }}>
                      Every 64-byte L1 cache line is in <strong>M</strong>odified (dirty, sole owner), <strong>E</strong>xclusive (clean, sole owner), <strong>S</strong>hared (read-only across cores), or <strong>I</strong>nvalid.
                    </p>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box">
                    <h4 className="panel-box-title" style={{ color: 'var(--danger)' }}>TAS: Continuous RFO Storm</h4>
                    <p style={{ margin: 0, fontSize: '0.82rem', color: 'var(--text-secondary)' }}>
                      Because <code>xchg</code> is a write, each spinner broadcasts a <strong>Read-For-Ownership (RFO)</strong> to invalidate all peers—even delaying the lock holder’s own unlock store!
                    </p>
                  </div>
                </Fragment>
                <Fragment index={3} focusMode="highlight">
                  <div className="panel-box">
                    <h4 className="panel-box-title" style={{ color: 'var(--ok)' }}>TTAS + Exponential Backoff</h4>
                    <p style={{ margin: 0, fontSize: '0.82rem', color: 'var(--text-secondary)' }}>
                      Spinning on a plain <code>load(relaxed)</code> keeps the line in <strong>S</strong> with zero bus traffic. On unlock, randomized exponential backoff avoids an immediate RFO thundering herd.
                    </p>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                Under hardware <strong>cache coherence</strong> (MESI / MOESI / MESIF), CPUs do not share raw registers; they transfer
                ownership of <strong>64-byte cache lines</strong>. Plain loads can be served concurrently out of multiple L1 caches in
                the <code>Shared</code> state. Any store or atomic RMW, however, requires transitioning the line to <code>Modified</code>,
                which forces the hardware to issue an <strong>RFO (Read-For-Ownership)</strong> invalidation to every other core caching that line.
              </p>
              <Callout kind="pitfall" title="Why TAS Slows Down Even the Holder">
                In a naive Test-and-Set loop, spinning cores continually steal the lock’s cache line away from the thread actually
                inside the critical section—especially if lock-guarded fields share the same 64-byte cache line! Adding{' '}
                <code>_mm_pause()</code> (x86) or <code>yield</code> (ARM64) inside the inner TTAS read loop also cuts power and
                avoids pipeline-flush stalls on hyper-threaded sibling cores.
              </Callout>
            </>
          ),
          terms: ['MESI Coherence', 'Read-For-Ownership (RFO)', 'TTAS Spinlock', 'Thundering Herd'],
        },
        {
          id: 'false-sharing-and-lock-convoying',
          title: 'Two Silent Throughput Killers: False Sharing & Lock Convoying',
          subtitle: 'Cache-line collisions without any logical sharing—and OS scheduler cascades under contention',
          tag: 'Failure Modes',
          fragments: 2,
          takeaway:
            'Coherence operates on 64-byte lines, not variables; false sharing destroys lock-free counters, while OS preemption turns short locks into convoys.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
              <FalseSharingAndConvoySvg />
              <div className="lab-grid-2">
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box">
                    <h4 className="panel-box-title" style={{ color: 'var(--danger)' }}>False Sharing Diagnosis &amp; Fix</h4>
                    <p style={{ margin: 0, fontSize: '0.83rem', color: 'var(--text-secondary)' }}>
                      Zero shared variables, yet cores ping-pong one 64 B line (<code>M ↔ I</code>) on every write. Fix by separating hot per-thread/per-shard fields with <code>alignas(64)</code> (C++) or <code>CachePadded&lt;T&gt;</code> (Rust; note ARM64 Apple M-series uses 128 B L2 lines—align to 128 B when targeting both).
                    </p>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box">
                    <h4 className="panel-box-title" style={{ color: 'var(--warn)' }}>Lock Convoying Physics</h4>
                    <p style={{ margin: 0, fontSize: '0.83rem', color: 'var(--text-secondary)' }}>
                      When a lock holder is preempted (or hits a page fault), waiters queue up behind it. Worse, once unlocked, a woken waiter may not run immediately while the former holder re-acquires or another thread barges—collapsing throughput to context-switch speed.
                    </p>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                <strong>False sharing</strong> is among the most deceptive performance bugs in multicore systems: an engineer eliminates
                all locks by giving each worker thread its own element <code>stats[tid]</code>, yet scaling collapses worse than a
                mutex. Because the hardware unit of coherence is the 64-byte cache line (128 bytes on Apple Silicon / some prefetcher pairs),
                adjacent 8-byte counters collide in hardware.
              </p>
              <Callout kind="production" title="C++17 hardware_destructive_interference_size">
                C++17 defines <code>std::hardware_destructive_interference_size</code> (typically 64 bytes on x86-64, 64–128 bytes on
                ARM64). In Rust, <code>crossbeam_utils::CachePadded&lt;T&gt;</code> automatically aligns to 128 bytes on x86-64/aarch64
                (to defeat Intel adjacent-line L2 spatial prefetchers as well as 128 B ARM64 lines).
              </Callout>
            </>
          ),
          terms: ['False Sharing', 'Lock Convoying'],
        },
        {
          id: 'usl-derivation-retrograde-scaling',
          title: 'Gunther’s Universal Scalability Law (USL): Modeling Retrograde Collapse',
          subtitle: 'Why adding cores past N_peak actively REDUCES total throughput',
          tag: 'Scaling Model',
          takeaway:
            'Amdahl’s Law flattens monotonically, but coherence crosstalk beta adds a quadratic denominator term that bends throughput backward past N_peak = sqrt((1 - alpha)/beta).',
          visual: (
            <Derivation
              title="Deriving Gunther’s Universal Scalability Law & Retrograde Peak"
              revealAllByDefault={false}
              steps={[
                {
                  label: 'Start from Amdahl’s Law (Serialization Only)',
                  tex: 'C_{\\text{Amdahl}}(N) = \\frac{N}{1 + \\alpha(N - 1)}',
                  note: 'Here alpha in [0, 1] is the serialized critical-section fraction. As N grows, speedup approaches 1/alpha monotonically (never decreases).',
                },
                {
                  label: 'Add Pairwise Coherence Crosstalk Penalty',
                  tex: 'C_{\\text{USL}}(N) = \\frac{N}{1 + \\alpha(N - 1) + \\beta N(N - 1)}',
                  note: 'Every pair of cores N(N-1)/2 exchanges cache invalidations (RFOs, false sharing, cross-socket bounces), adding a quadratic coherence term beta * N(N-1).',
                },
                {
                  label: 'Find the Retrograde Turnaround Peak (dC/dN = 0)',
                  tex: '\\frac{dC}{dN} = 0 \\implies (1 - \\alpha) - \\beta N^2 = 0 \\implies N_{\\text{peak}} = \\left\\lfloor \\sqrt{\\frac{1 - \\alpha}{\\beta}} \\right\\rfloor',
                  note: 'Beyond N_peak cores, the marginal coherence delay exceeds the marginal compute gain—adding cores lowers system throughput!',
                },
                {
                  label: 'Worked Numeric Check (alpha = 0.02, beta = 0.001)',
                  tex: 'N_{\\text{peak}} = \\left\\lfloor \\sqrt{\\frac{0.98}{0.001}} \\right\\rfloor = 31\\text{ cores},\\quad C(31) \\approx 12.25\\times \\;\\text{vs.}\\; C(64) \\approx 10.17\\times',
                  note: 'Doubling from 31 to 64 cores drops throughput by 17%! Only reducing beta (padded sharding, MCS local spin, or Flat Combining) pushes N_peak rightward.',
                },
              ]}
            />
          ),
          notes: (
            <>
              <p>
                Neil Gunther’s <strong>Universal Scalability Law (USL)</strong> (1993, 2007) captures the two distinct physical forces
                limiting parallel software:
              </p>
              <ul>
                <li><strong>Contention (<code>alpha</code>):</strong> Waiting in line for serialized work (critical sections, single queues). Caps scaling asymptotically at <code>1 / alpha</code>.</li>
                <li><strong>Coherency (<code>beta</code>):</strong> Point-to-point cache invalidations and cross-socket transfers needed to keep shared state consistent. Produces <strong>retrograde scaling</strong> when <code>beta &gt; 0</code>.</li>
              </ul>
              <Callout kind="research" title="Empirical Capacity Fitting in Production">
                In production load testing, benchmark at just 4–6 core counts (e.g., 1, 4, 8, 16, 32, 64), fit <code>(alpha, beta)</code> via
                nonlinear least squares, and read off <code>N_peak</code> immediately: high <code>alpha</code> demands sharding/finer
                granularity, while high <code>beta</code> points to cache-line bouncing, false sharing, or cross-NUMA lock ping-pong.
              </Callout>
            </>
          ),
          terms: ['Universal Scalability Law (USL)', 'Retrograde Scaling'],
          references: [
            {
              label: 'Guerrilla Capacity Planning: A Tactical Approach to Planning for Highly Scalable Applications and Services',
              authors: 'Gunther',
              venue: 'Springer',
              year: 2007,
            },
          ],
        },
        {
          id: 'lock-granularity-spectrum',
          title: 'From Coarse Locks to Sharding & Hand-over-Hand Locking',
          subtitle: 'Trading invariant simplicity for lower alpha and beta across the concurrency spectrum',
          tag: 'Granularity',
          fragments: 3,
          takeaway:
            'Sharding reduces contention Kx with minimal complexity; hand-over-hand coupling allows concurrent list traversal at the cost of per-hop atomic RMWs.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
              <LockGranularitySvg />
              <div className="lab-grid-3">
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box">
                    <h4 className="panel-box-title">Coarse Locking</h4>
                    <p style={{ margin: 0, fontSize: '0.82rem', color: 'var(--text-secondary)' }}>
                      Single mutex makes multi-field invariants trivial and deadlock-free, but forces <code>alpha ≈ 1</code> under heavy mutation.
                    </p>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box">
                    <h4 className="panel-box-title" style={{ color: 'var(--accent)' }}>Lock Striping / Sharding</h4>
                    <p style={{ margin: 0, fontSize: '0.82rem', color: 'var(--text-secondary)' }}>
                      Partition keys across <code>K</code> cache-line-padded mutexes (e.g., Java <code>ConcurrentHashMap</code> segments, allocator arenas). Global ops lock stripes <code>0..K-1</code> in index order.
                    </p>
                  </div>
                </Fragment>
                <Fragment index={3} focusMode="highlight">
                  <div className="panel-box">
                    <h4 className="panel-box-title" style={{ color: 'var(--purple)' }}>Hand-over-Hand (Lock Coupling)</h4>
                    <p style={{ margin: 0, fontSize: '0.82rem', color: 'var(--text-secondary)' }}>
                      Hold <code>curr</code>, acquire <code>curr-&gt;next</code>, release <code>curr</code>. Prevents structural tearing during traversal without blocking disjoint sublists.
                    </p>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                Choosing lock granularity means balancing three engineering costs: <strong>(1) contention (<code>alpha</code>)</strong>,{' '}
                <strong>(2) atomic/coherence overhead per operation</strong>, and <strong>(3) deadlock complexity</strong>.
              </p>
              <Callout kind="production" title="Why Sharding Beats Per-Node Locking in Most Hash Tables">
                Per-node hand-over-hand locking pays an atomic lock/unlock on <em>every pointer hop</em>—catastrophic for cache locality
                on long chains. In practice, systems like DashMap (Rust), Java <code>ConcurrentHashMap</code> (bucket-head locking),
                and Linux kernel dcache/inode hash tables use <strong>sharded bucket locks</strong> (padded or hashed into power-of-2
                lock stripes) so lookups touch only one cache-hot lock word.
              </Callout>
            </>
          ),
          terms: ['Lock Striping', 'Hand-over-Hand Locking'],
          references: [
            {
              label: 'Concurrency of Operations on B-Trees (Lock Coupling / Crabbing)',
              authors: 'Bayer, Schkolnick',
              venue: 'Acta Informatica',
              year: 1977,
            },
          ],
        },
        {
          id: 'contention-throughput-lab',
          title: 'Interactive Lab: Cache Coherence, False Sharing & Contention Scaling',
          subtitle: 'Predict at Step 0, then inspect 64 B MESI traffic, USL retrograde collapse, and padded sharding',
          tag: 'Interactive Lab',
          takeaway:
            'Lowering alpha without lowering beta still crashes past N_peak; true scaling requires isolating both serialization (sharding) and cache-line crosstalk (64 B padding).',
          visual: <ContentionThroughputLab />,
          notes: (
            <>
              <p>
                Follow the <strong>Predict → Observe → Explain</strong> sequence inside the lab:
              </p>
              <ol>
                <li>Select <strong>False-Shared Array</strong> at 32 cores. Notice <code>alpha = 0.005</code> is tiny (8x lower than Coarse TAS!), yet predict what happens to throughput at Step 2.</li>
                <li>Advance to Step 1 and Step 2: <code>beta = 0.0095</code> drives <code>N_peak = 10</code> cores, collapsing 32-core speedup to just <code>3.02x</code>!</li>
                <li>Switch to <strong>64 B Padded Shards</strong> and observe how moving each counter onto its own 64-byte cache line cuts <code>beta</code> by 50x and restores near-linear scaling.</li>
              </ol>
            </>
          ),
        },
        {
          id: 'check-usl-and-false-sharing',
          title: 'Diagnostic Check: Retrograde Scaling & False Sharing',
          subtitle: 'Predict → Observe → Explain',
          tag: 'Check',
          takeaway:
            'Adjacent 8-byte atomic counters share a 64-byte cache line, driving USL coherence crosstalk beta high until padded with alignas(64).',
          visual: (
            <CheckQuestion
              scenario={`struct Metrics { std::atomic<uint64_t> hits[64]; }; // sizeof(hits) = 512 B\n// Thread i only calls hits[i].fetch_add(1, std::memory_order_relaxed);`}
              prompt="A 64-core server runs 64 threads where thread i exclusively increments hits[i] with zero locks and relaxed memory order. Throughput drops by 4x when scaling from 8 to 32 threads. What is the dominant root cause and exact fix?"
              options={[
                {
                  id: 'a',
                  label: 'Relaxed atomics reorder increments across cores and trigger lock convoying',
                  detail: 'Switch fetch_add to seq_cst so the store buffer drains cleanly before every subsequent increment.',
                },
                {
                  id: 'b',
                  label: 'Amdahl serialization alpha grows linearly because 64 threads call fetch_add',
                  detail: 'Replace atomic fetch_add with a shared pthread_mutex_t so threads sleep rather than compete on atomics.',
                },
                {
                  id: 'c',
                  label: 'Eight adjacent uint64_t slots share each 64 B line, causing M/I false sharing',
                  detail: 'Pad each element to alignas(64) (or CachePadded<T>) so distinct cores never invalidate each other’s line.',
                },
                {
                  id: 'd',
                  label: 'The Linux futex hash table collides because hits[64] sits on one memory page',
                  detail: 'Allocate each hits[i] with mmap() on a separate 4 KiB page to isolate kernel wait-queue buckets.',
                },
              ]}
              correctId="c"
              explanation="Even with relaxed ordering and disjoint indices, 8 consecutive uint64_t values (64 bytes) occupy one cache line. Every core's fetch_add issues an RFO invalidation to the 7 neighboring threads sharing that line, driving USL coherence crosstalk beta sky-high. Padding each slot to 64 bytes (or 128 B on prefetch-paired CPUs) eliminates the false sharing."
            />
          ),
          notes: (
            <>
              <p>
                <strong>Why Option C Explains the 4× Slowdown:</strong> Even though every thread writes to a different
                array index <code>hits[i]</code> and uses <code>memory_order_relaxed</code> (so Option A is false, and
                no OS mutex or futex is touched, making Options B and D irrelevant), CPU cache coherence tracks memory in{' '}
                <strong>64-byte cache lines</strong>, not 8-byte integers. Eight adjacent <code>uint64_t</code>{' '}
                counters pack into a single 64-byte line.
              </p>
              <p>
                Whenever core <code>0</code> increments <code>hits[0]</code>, its store fires a Read-For-Ownership (RFO)
                invalidation that evicts the line from cores <code>1..7</code>—spiking Gunther’s coherence factor{' '}
                <code>beta</code> and driving throughput down past <code>N_peak</code>. If you inspect this binary with{' '}
                <code>perf c2c</code> (Topic 3.2), that cache line jumps out with tens of thousands of <code>HITM</code>{' '}
                (Hit In Modified) stalls across byte offsets <code>+0x00</code> through <code>+0x38</code>.
              </p>
            </>
          ),
        },
      ],
    },
  ],
};
