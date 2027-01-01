import type { Topic } from '@/types/content';
import { Callout } from '@/components/Callout';
import {
  CheckQuestion,
  CodeWalkthrough,
  Derivation,
  Fragment,
  MathFormula,
  MetricChart,
  StateTrace,
} from '@/primitives';

function ConcurrencyVsParallelismSvg() {
  return (
    <svg
      viewBox="0 0 820 226"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 820, margin: '0 auto' }}
      role="img"
      aria-label="Comparison of Concurrency on 1 CPU core interleaving Task A and Task B over time versus Parallelism on 2 CPU cores executing Task A and Task B simultaneously"
    >
      {/* Left: Concurrency (1 Core, Interleaved) */}
      <rect x="14" y="10" width="386" height="206" rx="10" fill="var(--bg-elevated)" stroke="var(--accent)" strokeWidth="1.7" />
      <text x="30" y="33" fontSize="12" fontWeight="700" fill="var(--accent)">
        A. Concurrency (Structure) — 1 Core Time-Slicing
      </text>
      <text x="30" y="50" fontSize="10.2" fill="var(--text-muted)">
        Overlapping task lifetimes; OS context-switches at t₁, t₂, t₃
      </text>

      {/* Core 0 timeline */}
      <text x="30" y="96" fontSize="11" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
        Core 0
      </text>
      <rect x="86" y="72" width="70" height="38" rx="6" fill="var(--accent-soft)" stroke="var(--accent)" strokeWidth="1.5" />
      <text x="121" y="95" textAnchor="middle" fontSize="11" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
        T1 (1)
      </text>

      <rect x="160" y="72" width="70" height="38" rx="6" fill="var(--teal-soft)" stroke="var(--teal)" strokeWidth="1.5" />
      <text x="195" y="95" textAnchor="middle" fontSize="11" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
        T2 (1)
      </text>

      <rect x="234" y="72" width="70" height="38" rx="6" fill="var(--accent-soft)" stroke="var(--accent)" strokeWidth="1.5" />
      <text x="269" y="95" textAnchor="middle" fontSize="11" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
        T1 (2)
      </text>

      <rect x="308" y="72" width="76" height="38" rx="6" fill="var(--teal-soft)" stroke="var(--teal)" strokeWidth="1.5" />
      <text x="346" y="95" textAnchor="middle" fontSize="11" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
        T2 (2)
      </text>

      {/* Time axis */}
      <line x1="86" y1="126" x2="384" y2="126" stroke="var(--border-strong)" strokeWidth="1.4" />
      <text x="235" y="142" textAnchor="middle" fontSize="10" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        time → (only 1 instruction stream active per cycle)
      </text>

      <rect x="30" y="156" width="354" height="46" rx="7" fill="var(--warn-soft)" stroke="var(--warn-border)" />
      <text x="207" y="175" textAnchor="middle" fontSize="10.4" fontWeight="700" fill="var(--warn)">
        Still races! Preemption between load &amp; store interleaves T1/T2
      </text>
      <text x="207" y="191" textAnchor="middle" fontSize="9.8" fill="var(--text-secondary)">
        Concurrency is about dealing with multiple tasks at once
      </text>

      {/* Right: Parallelism (2 Cores, Simultaneous) */}
      <rect x="420" y="10" width="386" height="206" rx="10" fill="var(--bg-elevated)" stroke="var(--ok)" strokeWidth="1.7" />
      <text x="436" y="33" fontSize="12" fontWeight="700" fill="var(--ok)">
        B. Parallelism (Execution) — 2 Cores Simultaneous
      </text>
      <text x="436" y="50" fontSize="10.2" fill="var(--text-muted)">
        Two independent hardware pipelines execute in the same cycle
      </text>

      {/* Core 0 */}
      <text x="436" y="88" fontSize="11" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
        Core 0
      </text>
      <rect x="492" y="66" width="144" height="32" rx="6" fill="var(--accent-soft)" stroke="var(--accent)" strokeWidth="1.5" />
      <text x="564" y="86" textAnchor="middle" fontSize="11" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
        T1 (1)
      </text>
      <rect x="642" y="66" width="148" height="32" rx="6" fill="var(--accent-soft)" stroke="var(--accent)" strokeWidth="1.5" />
      <text x="716" y="86" textAnchor="middle" fontSize="11" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
        T1 (2)
      </text>

      {/* Core 1 */}
      <text x="436" y="128" fontSize="11" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
        Core 1
      </text>
      <rect x="492" y="106" width="144" height="32" rx="6" fill="var(--teal-soft)" stroke="var(--teal)" strokeWidth="1.5" />
      <text x="564" y="126" textAnchor="middle" fontSize="11" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
        T2 (1)
      </text>
      <rect x="642" y="106" width="148" height="32" rx="6" fill="var(--teal-soft)" stroke="var(--teal)" strokeWidth="1.5" />
      <text x="716" y="126" textAnchor="middle" fontSize="11" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
        T2 (2)
      </text>

      {/* Shared RAM banner */}
      <rect x="436" y="156" width="354" height="46" rx="7" fill="var(--ok-soft)" stroke="var(--ok-border)" />
      <text x="613" y="175" textAnchor="middle" fontSize="10.4" fontWeight="700" fill="var(--ok)">
        Both cores read &amp; write the SAME shared heap address space
      </text>
      <text x="613" y="191" textAnchor="middle" fontSize="9.8" fill="var(--text-secondary)">
        Parallelism is about physically doing multiple things at once
      </text>
    </svg>
  );
}

function CriticalSectionContractSvg() {
  return (
    <svg
      viewBox="0 0 820 198"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 820, margin: '0 auto' }}
      role="img"
      aria-label="Two threads competing for entry into a Critical Section guarded by acquire and release gates"
    >
      <defs>
        <marker id="cs-arr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--accent)" />
        </marker>
        <marker id="cs-arr-ok" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--ok)" />
        </marker>
      </defs>

      {/* Threads on left */}
      <rect x="18" y="28" width="142" height="54" rx="8" fill="var(--accent-soft)" stroke="var(--accent)" strokeWidth="1.6" />
      <text x="89" y="51" textAnchor="middle" fontSize="11.5" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
        Thread T0
      </text>
      <text x="89" y="69" textAnchor="middle" fontSize="10" fill="var(--ok)" fontWeight="600">
        Holds lock → inside CS
      </text>

      <rect x="18" y="114" width="142" height="54" rx="8" fill="var(--warn-soft)" stroke="var(--warn)" strokeWidth="1.6" />
      <text x="89" y="137" textAnchor="middle" fontSize="11.5" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
        Thread T1
      </text>
      <text x="89" y="155" textAnchor="middle" fontSize="10" fill="var(--warn)" fontWeight="600">
        Blocked at lock() gate
      </text>

      {/* Entry Gate */}
      <line x1="160" y1="55" x2="218" y2="55" stroke="var(--ok)" strokeWidth="2" markerEnd="url(#cs-arr-ok)" />
      <line x1="160" y1="141" x2="218" y2="141" stroke="var(--warn)" strokeWidth="2" strokeDasharray="4 3" />

      <rect x="224" y="20" width="136" height="156" rx="10" fill="var(--bg-subtle)" stroke="var(--border-strong)" strokeWidth="1.6" />
      <text x="292" y="43" textAnchor="middle" fontSize="11" fontWeight="700" fill="var(--text)">
        ENTRY GATE
      </text>
      <text x="292" y="60" textAnchor="middle" fontSize="10" fontFamily="var(--font-mono)" fill="var(--accent)">
        lock() / acquire()
      </text>
      <rect x="240" y="76" width="104" height="28" rx="5" fill="var(--ok-soft)" stroke="var(--ok-border)" />
      <text x="292" y="94" textAnchor="middle" fontSize="10" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--ok)">
        T0 PASSES ✓
      </text>
      <rect x="240" y="118" width="104" height="36" rx="5" fill="var(--warn-soft)" stroke="var(--warn-border)" />
      <text x="292" y="134" textAnchor="middle" fontSize="9.6" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--warn)">
        T1 WAITS
      </text>
      <text x="292" y="148" textAnchor="middle" fontSize="9" fill="var(--text-muted)">
        spins or sleeps
      </text>

      {/* Critical Section Box */}
      <line x1="360" y1="90" x2="404" y2="90" stroke="var(--ok)" strokeWidth="2" markerEnd="url(#cs-arr-ok)" />
      <rect x="410" y="28" width="210" height="140" rx="10" fill="var(--ok-soft)" stroke="var(--ok)" strokeWidth="2" />
      <text x="515" y="54" textAnchor="middle" fontSize="12" fontWeight="700" fill="var(--ok)">
        CRITICAL SECTION (≤ 1 Thread)
      </text>
      <rect x="428" y="68" width="174" height="58" rx="6" fill="var(--bg-elevated)" stroke="var(--ok-border)" />
      <text x="515" y="88" textAnchor="middle" fontSize="11" fontFamily="var(--font-mono)" fill="var(--text)">
        tmp = counter;
      </text>
      <text x="515" y="104" textAnchor="middle" fontSize="11" fontFamily="var(--font-mono)" fill="var(--text)">
        counter = tmp + 1;
      </text>
      <text x="515" y="120" textAnchor="middle" fontSize="9.5" fill="var(--text-muted)">
        Executes with exclusive ownership
      </text>
      <text x="515" y="152" textAnchor="middle" fontSize="10" fontWeight="650" fill="var(--ok)">
        Safety: Never 2 threads inside at once
      </text>

      {/* Exit Gate */}
      <line x1="620" y1="98" x2="662" y2="98" stroke="var(--accent)" strokeWidth="2" markerEnd="url(#cs-arr)" />
      <rect x="668" y="42" width="134" height="112" rx="10" fill="var(--bg-subtle)" stroke="var(--border-strong)" strokeWidth="1.6" />
      <text x="735" y="68" textAnchor="middle" fontSize="11" fontWeight="700" fill="var(--text)">
        EXIT GATE
      </text>
      <text x="735" y="87" textAnchor="middle" fontSize="10" fontFamily="var(--font-mono)" fill="var(--accent)">
        unlock() / release()
      </text>
      <text x="735" y="114" textAnchor="middle" fontSize="9.6" fill="var(--text-secondary)">
        Clears ownership &amp;
      </text>
      <text x="735" y="129" textAnchor="middle" fontSize="9.6" fill="var(--text-secondary)">
        admits waiting T1
      </text>
    </svg>
  );
}

function BakeryTicketSvg() {
  const threads = [
    { id: 'T0', choosing: 'false', ticket: '2', pair: '(2, 0)', status: 'Waiting (2,0) < (2,1)', tone: 'ok' as const },
    { id: 'T1', choosing: 'false', ticket: '2', pair: '(2, 1)', status: 'Spins on T0 (tie-break!)', tone: 'warn' as const },
    { id: 'T2', choosing: 'true', ticket: '0 → 3', pair: '(3, 2)', status: 'Computing 1 + max = 3', tone: 'accent' as const },
  ];

  return (
    <svg
      viewBox="0 0 820 206"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 820, margin: '0 auto' }}
      role="img"
      aria-label="Lamport Bakery Algorithm with N choosing flags and N ticket numbers showing lexicographical tie-breaking between T0 and T1"
    >
      <rect x="14" y="10" width="792" height="186" rx="10" fill="var(--bg-elevated)" stroke="var(--border-strong)" strokeWidth="1.5" />
      <text x="32" y="34" fontSize="12" fontWeight="700" fill="var(--text)">
        Lamport’s Bakery (1974): Shared Arrays choosing[0..N−1] and number[0..N−1] (Read/Write Only)
      </text>
      <text x="32" y="51" fontSize="10.2" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        Doorway: choosing[i]=1 → number[i]=1+max(number) → choosing[i]=0 · Wait while choosing[j] OR (number[j], j) &lt; (number[i], i)
      </text>

      {threads.map((th, idx) => {
        const x = 28 + idx * 258;
        const fill =
          th.tone === 'ok'
            ? 'var(--ok-soft)'
            : th.tone === 'warn'
            ? 'var(--warn-soft)'
            : 'var(--accent-soft)';
        const stroke =
          th.tone === 'ok' ? 'var(--ok)' : th.tone === 'warn' ? 'var(--warn)' : 'var(--accent)';
        return (
          <g key={th.id} transform={`translate(${x}, 66)`}>
            <rect x="0" y="0" width="244" height="114" rx="8" fill={fill} stroke={stroke} strokeWidth="1.6" />
            <text x="14" y="23" fontSize="12.5" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
              {th.id}
            </text>
            <text x="230" y="23" textAnchor="end" fontSize="11" fontWeight="700" fontFamily="var(--font-mono)" fill={stroke}>
              key = {th.pair}
            </text>
            <rect x="12" y="34" width="220" height="44" rx="5" fill="var(--bg-elevated)" stroke="var(--border)" />
            <text x="22" y="52" fontSize="10.4" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
              choosing[{idx}] = {th.choosing}
            </text>
            <text x="22" y="68" fontSize="10.4" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
              number[{idx}]   = {th.ticket}
            </text>
            <text x="122" y="99" textAnchor="middle" fontSize="10.2" fontWeight="700" fill={stroke}>
              {th.status}
            </text>
          </g>
        );
      })}
    </svg>
  );
}

function AtomicRmwTableSvg() {
  const rows = [
    {
      op: 'TAS(addr)',
      semantics: 'old = *addr; *addr = 1; return old',
      hw: 'x86: XCHG / BTS · ARM64: SWP',
      power: 'CN = 2',
    },
    {
      op: 'FAA(addr, d)',
      semantics: 'old = *addr; *addr = old + d; return old',
      hw: 'x86: LOCK XADD · ARM64: LDADDAL',
      power: 'CN = 2',
    },
    {
      op: 'CAS(addr, exp, new)',
      semantics: 'if (*addr == exp) { *addr = new; return true; }',
      hw: 'x86: LOCK CMPXCHG · ARM64: CASAL',
      power: 'CN = ∞',
    },
    {
      op: 'LL(addr) / SC(addr, v)',
      semantics: 'reserve line; SC writes v iff line untouched',
      hw: 'ARM64: LDAXR / STLXR · RISC-V: LR/SC',
      power: 'CN = ∞',
    },
  ];

  return (
    <svg
      viewBox="0 0 820 202"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 820, margin: '0 auto' }}
      role="img"
      aria-label="Comparison of four canonical hardware atomic read-modify-write primitives: Test-and-Set, Fetch-and-Add, Compare-and-Swap, and Load-Linked/Store-Conditional"
    >
      <rect x="14" y="8" width="792" height="186" rx="10" fill="var(--bg-elevated)" stroke="var(--border-strong)" strokeWidth="1.4" />
      <text x="30" y="30" fontSize="10.5" fontWeight="700" fill="var(--text-muted)">PRIMITIVE</text>
      <text x="184" y="30" fontSize="10.5" fontWeight="700" fill="var(--text-muted)">INDIVISIBLE SEMANTICS (1 ATOMIC STEP)</text>
      <text x="518" y="30" fontSize="10.5" fontWeight="700" fill="var(--text-muted)">HARDWARE ISA</text>
      <text x="734" y="30" fontSize="10.5" fontWeight="700" fill="var(--accent)">POWER</text>
      <line x1="24" y1="39" x2="796" y2="39" stroke="var(--border)" />

      {rows.map((r, i) => {
        const y = 48 + i * 36;
        const isInf = r.power.includes('∞');
        return (
          <g key={r.op} transform={`translate(0, ${y})`}>
            <rect
              x="22"
              y="0"
              width="776"
              height="30"
              rx="6"
              fill={isInf ? 'var(--ok-soft)' : 'var(--bg-subtle)'}
              stroke={isInf ? 'var(--ok-border)' : 'var(--border)'}
            />
            <text x="30" y="19" fontSize="11" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
              {r.op}
            </text>
            <text x="184" y="19" fontSize="10.3" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
              {r.semantics}
            </text>
            <text x="518" y="19" fontSize="10" fontFamily="var(--font-mono)" fill="var(--text-muted)">
              {r.hw}
            </text>
            <text
              x="734"
              y="19"
              fontSize="11"
              fontWeight="700"
              fontFamily="var(--font-mono)"
              fill={isInf ? 'var(--ok)' : 'var(--accent)'}
            >
              {r.power}
            </text>
          </g>
        );
      })}
    </svg>
  );
}

export const concurrencyAndMutualExclusionTopic: Topic = {
  id: 'concurrency-and-mutual-exclusion',
  number: '1.1',
  title: 'Concurrency vs. Parallelism, Races & Mutual Exclusion',
  summary:
    'Why hardware power limits forced multicore CPUs, how interleaved read-modify-write sequences lose updates, formal Critical Section safety/liveness axioms, and how classical software locks give way to hardware atomic RMWs.',
  status: 'ready',
  sections: [
    {
      id: 'concurrency-parallelism-races',
      number: '1.1.1',
      title: 'Why Multicore? Concurrency, Parallelism & Lost Updates',
      depth: 'concept',
      summary:
        'Distinguish concurrent structure from parallel execution, step through a 2-thread counter++ lost-update interleaving, formalize the Critical Section contract, and quantify Amdahl’s serial scaling ceiling.',
      prerequisites: [
        'Basic programming (threads, variables, arrays)',
        'Single-core sequential instruction execution order',
      ],
      terms: [
        'Concurrency',
        'Parallelism',
        'Read-Modify-Write (RMW)',
        'Race Condition',
        'Critical Section',
        'Mutual Exclusion',
        'Deadlock-Freedom',
        'Starvation-Freedom',
        "Amdahl's Law",
      ],
      slides: [
        {
          id: 'multicore-power-wall',
          title: 'From Clock Scaling to Multicore: Concurrency vs. Parallelism',
          subtitle: 'Why CPUs stopped getting faster at 4 GHz—and why interleaving is not the same as simultaneous execution',
          tag: 'Concept · Foundations',
          fragments: 2,
          takeaway:
            'Concurrency is overlapping task lifetimes (even on 1 core); Parallelism is simultaneous physical execution on multiple cores—and BOTH can corrupt shared state.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
              <ConcurrencyVsParallelismSvg />
              <div className="lab-grid-2">
                <Fragment index={1} focusMode="highlight" style={{ minWidth: 0 }}>
                  <div className="panel-box" style={{ minWidth: 0 }}>
                    <div className="panel-box-title">1. Why Multicore? The Power Wall</div>
                    <p style={{ margin: 0, fontSize: '0.83rem', color: 'var(--text-secondary)' }}>
                      Dynamic chip power scales as <MathFormula tex="P \propto C \cdot V^2 \cdot f" />. Once voltage{' '}
                      <code>V</code> hit leakage floors around 2004 (end of Dennard scaling), raising clock frequency{' '}
                      <code>f</code> melted silicon—so architects stamped multiple cores sharing one memory space.
                    </p>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight" style={{ minWidth: 0 }}>
                  <div className="panel-box" style={{ minWidth: 0 }}>
                    <div className="panel-box-title">2. Threads Share Heap, Isolate Registers</div>
                    <p style={{ margin: 0, fontSize: '0.83rem', color: 'var(--text-secondary)' }}>
                      Each thread has its own <strong>Program Counter</strong>, call stack, and CPU registers, while all
                      threads inside one process share the same <strong>heap and global variables</strong>. Concurrency
                      decomposes tasks; parallelism executes them physically at once.
                    </p>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                Before ~2004, software automatically ran faster every two years because chipmakers shrank transistors,
                lowered voltage <code>V</code>, and cranked clock frequency <code>f</code> (Dennard scaling). When{' '}
                <code>V</code> could no longer drop below ~1 V without severe static current leakage, power density{' '}
                <MathFormula tex="P \propto C \cdot V^2 \cdot f" /> hit a thermal ceiling. Instead of one 10 GHz core,
                modern CPUs pack 8–192+ cores onto a die.
              </p>
              <p>
                Engineers often conflate <strong>concurrency</strong> and <strong>parallelism</strong> (famously
                distinguished by Rob Pike):
              </p>
              <ul>
                <li>
                  <strong>Concurrency (Program Structure):</strong> Two or more computations whose lifetimes overlap in
                  time. Even on a <em>single</em> CPU core, an OS timer interrupt can pause Thread 1 midway through a
                  function and schedule Thread 2—creating interleaved execution.
                </li>
                <li>
                  <strong>Parallelism (Hardware Execution):</strong> Two or more computations executing physically at the
                  exact same clock cycle across distinct CPU cores, SIMD vector lanes, or GPU streaming multiprocessors.
                </li>
              </ul>
              <Callout kind="invariant" title="Single-Core Does NOT Mean Race-Free">
                Any shared mutable variable accessed without coordination can break under concurrency alone (via OS
                preemption on 1 core) OR under parallelism (two cores writing simultaneously). Correctness primitives
                must hold under arbitrary interleavings and simultaneous execution.
              </Callout>
            </>
          ),
          terms: ['Concurrency', 'Parallelism'],
        },
        {
          id: 'counter-race-interleaving',
          title: 'The Motivating Failure: Why counter++ Loses Updates',
          subtitle: 'Tracing a single C statement into three machine instructions across two threads',
          tag: 'Concept · Worked Interleaving',
          takeaway:
            'High-level counter++ is a 3-step Read-Modify-Write (LD → ADD → ST); interleaving two threads between LD and ST overwrites one increment silently.',
          visual: (
            <StateTrace
              title="Worked 2-Thread Race: Both T0 and T1 Execute counter++ (Initial counter = 10)"
              columns={['Location / Register', 'Current Value', 'Step Transition']}
              steps={[
                {
                  label: 'Initial',
                  summary: 'Shared heap variable counter = 10. Both threads are about to run counter++ (expected final value = 12).',
                  state: {
                    'RAM [counter]': '10',
                    'T0 Reg r0': '—',
                    'T1 Reg r1': '—',
                    'T0 PC': 'LD r0, [counter]',
                    'T1 PC': 'LD r1, [counter]',
                  },
                },
                {
                  label: 'T0: LD r0',
                  summary: 'T0 reads shared memory into its private CPU register r0 = 10. RAM still holds 10.',
                  state: {
                    'RAM [counter]': '10',
                    'T0 Reg r0': '10',
                    'T1 Reg r1': '—',
                    'T0 PC': 'ADD r0, r0, #1',
                    'T1 PC': 'LD r1, [counter]',
                  },
                },
                {
                  label: 'T1: LD r1 (Preempt!)',
                  summary: 'OS preempts T0 (or Core 1 runs T1 concurrently): T1 also reads the old value 10 into its private r1!',
                  state: {
                    'RAM [counter]': '10',
                    'T0 Reg r0': '10',
                    'T1 Reg r1': '10',
                    'T0 PC': 'ADD r0, r0, #1',
                    'T1 PC': 'ADD r1, r1, #1',
                  },
                },
                {
                  label: 'T0: ADD r0',
                  summary: 'T0 adds 1 inside private register r0 (10 → 11). T1 still holds stale 10 in r1.',
                  state: {
                    'RAM [counter]': '10',
                    'T0 Reg r0': '11',
                    'T1 Reg r1': '10',
                    'T0 PC': 'ST [counter], r0',
                    'T1 PC': 'ADD r1, r1, #1',
                  },
                },
                {
                  label: 'T0: ST 11',
                  summary: 'T0 writes r0 = 11 back to RAM [counter]. So far RAM reflects T0’s increment.',
                  state: {
                    'RAM [counter]': '11',
                    'T0 Reg r0': '11',
                    'T1 Reg r1': '10',
                    'T0 PC': 'done',
                    'T1 PC': 'ADD r1, r1, #1',
                  },
                },
                {
                  label: 'T1: ADD + ST 11 (Lost!)',
                  status: 'fault',
                  summary: 'LOST UPDATE! T1 adds 1 to its stale r1 = 10 → 11 and overwrites RAM [counter] with 11. Expected 12, got 11!',
                  state: {
                    'RAM [counter]': '11 (LOST 1!)',
                    'T0 Reg r0': '11',
                    'T1 Reg r1': '11',
                    'T0 PC': 'done',
                    'T1 PC': 'done',
                  },
                },
              ]}
            />
          ),
          notes: (
            <>
              <p>
                A single line like <code>counter++</code> looks indivisible in C, Java, Python, or Rust, but CPUs execute
                load-store pipelines. Unless explicitly instructed otherwise, the compiler lowers <code>counter++</code>{' '}
                into three separate steps—a <strong>Read-Modify-Write (RMW)</strong> sequence:
              </p>
              <ol>
                <li>
                  <strong>Read (<code>LD</code>):</strong> Copy <code>counter</code> from shared memory into a thread-private register.
                </li>
                <li>
                  <strong>Modify (<code>ADD</code>):</strong> Increment that private register by 1.
                </li>
                <li>
                  <strong>Write (<code>ST</code>):</strong> Store the register back to shared memory.
                </li>
              </ol>
              <p>
                Because the outcome depends on the exact relative timing (interleaving) of threads reading and writing
                shared state, this bug is a <strong>race condition</strong>.
              </p>
              <Callout kind="pitfall" title="Why Testing Rarely Catches RMW Races">
                In a 2-thread loop running 1,000 iterations, each <code>LD → ADD → ST</code> window spans only a few
                nanoseconds. On a lightly loaded laptop, threads may miss the overlap window 999 times out of 1,000—then
                silently corrupt billing balances or reference counts under production traffic spikes.
              </Callout>
            </>
          ),
          terms: ['Read-Modify-Write (RMW)', 'Race Condition'],
        },
        {
          id: 'critical-section-requirements',
          title: 'Formalizing Mutual Exclusion: Safety, Liveness & Fairness',
          subtitle: 'The three exact properties every correct lock must satisfy',
          tag: 'Concept · Formal Contract',
          fragments: 3,
          takeaway:
            'A Critical Section protocol requires Mutual Exclusion (safety: at most one thread inside), Deadlock-Freedom (system progress), and ideally Starvation-Freedom (per-thread fairness).',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
              <CriticalSectionContractSvg />
              <div className="lab-grid-3">
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--ok-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--ok)' }}>
                      1. Mutual Exclusion (Safety)
                    </div>
                    <p style={{ margin: 0, fontSize: '0.82rem', color: 'var(--text-secondary)' }}>
                      No two threads are simultaneously executing inside the <strong>Critical Section (CS)</strong>.
                      Formally, if thread <code>A</code> enters before <code>B</code> enters, <code>A</code> must exit
                      before <code>B</code> enters.
                    </p>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box">
                    <div className="panel-box-title" style={{ color: 'var(--accent)' }}>
                      2. Deadlock-Freedom (Progress)
                    </div>
                    <p style={{ margin: 0, fontSize: '0.82rem', color: 'var(--text-secondary)' }}>
                      If one or more threads try to acquire the lock and no thread stays inside the CS forever,{' '}
                      <strong>some</strong> thread eventually enters. Prevents system-wide freeze (including livelock).
                    </p>
                  </div>
                </Fragment>
                <Fragment index={3} focusMode="highlight">
                  <div className="panel-box">
                    <div className="panel-box-title" style={{ color: 'var(--purple)' }}>
                      3. Starvation-Freedom (Liveness)
                    </div>
                    <p style={{ margin: 0, fontSize: '0.82rem', color: 'var(--text-secondary)' }}>
                      Every individual thread attempting <code>lock()</code> eventually enters the CS (stronger:{' '}
                      <strong>Bounded Waiting</strong> caps how many times others can overtake it).
                    </p>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                Notice the classic separation between <strong>Safety</strong> and <strong>Liveness</strong> (Alpern &amp;
                Schneider, 1985):
              </p>
              <ul>
                <li>
                  <strong>Safety ("nothing bad ever happens"):</strong> Mutual exclusion. A lock that rejects every
                  thread satisfies Mutual Exclusion trivially—which is why Safety alone is useless!
                </li>
                <li>
                  <strong>Liveness ("something good eventually happens"):</strong> Deadlock-freedom ensures the system
                  as a whole keeps making progress (e.g., excludes both <em>deadlock</em>, where threads wait in a
                  cycle, and <em>livelock</em>, where threads keep yielding politely forever without entering).
                  Starvation-freedom strengthens liveness to guarantee <em>every</em> caller succeeds.
                </li>
              </ul>
              <Callout kind="invariant" title="Model Hypothesis: Threads Do Not Crash Inside the Lock">
                Classical mutual exclusion guarantees Deadlock-Freedom and Starvation-Freedom ONLY assuming every
                thread that enters the CS eventually calls <code>unlock()</code>. If a thread is killed, panics, or
                stalls indefinitely while holding a lock, blocking callers hang—motivating non-blocking guarantees in
                Topic 1.2.
              </Callout>
            </>
          ),
          terms: ['Critical Section', 'Mutual Exclusion', 'Deadlock-Freedom', 'Starvation-Freedom'],
        },
        {
          id: 'amdahl-serial-bottleneck-chart',
          title: 'Amdahl’s Ceiling: Quantifying Why Locks Throttle Scaling',
          subtitle: 'Why even a 5% serialized critical section caps a 64-core server at 15.4× speedup',
          tag: 'Concept · Performance Law',
          fragments: 1,
          takeaway:
            'By Amdahl’s Law, S(P) = 1 / ((1 − p) + p/P): a serial critical-section fraction of just 5% caps speedup at 20× even with infinite CPU cores.',
          visual: (
            <div className="lab-grid-2" style={{ alignItems: 'start' }}>
              <Derivation
                title="Deriving Amdahl's Law (Fixed Problem Size)"
                revealAllByDefault={false}
                steps={[
                  {
                    label: 'Split Total Single-Core Time T(1) = 1',
                    tex: 'T(1) = (1 - p) + p = 1',
                    note: 'Fraction (1 − p) is strictly serial (e.g., waiting on one global lock); fraction p parallelizes cleanly.',
                  },
                  {
                    label: 'Run Parallel Portion Across P Cores',
                    tex: 'T(P) = (1 - p) + \\frac{p}{P}',
                    note: 'Serial fraction (1 − p) cannot shrink with more cores; only p shrinks by P.',
                  },
                  {
                    label: 'Speedup S(P) & Asymptotic Ceiling',
                    tex: 'S(P) = \\frac{1}{(1 - p) + \\frac{p}{P}} \\xrightarrow{P \\to \\infty} \\frac{1}{1 - p}',
                    note: 'At 5% serial (1−p = 0.05), infinite cores can never beat 1 / 0.05 = 20×.',
                  },
                ]}
              />
              <Fragment index={1} focusMode="highlight">
                <MetricChart
                  title="64-Core Speedup vs. Serial Critical-Section Fraction"
                  defaultScale="linear"
                  footnote="S(64) = 1 / ((1 − p) + p/64). Even 10% lock serialization wastes 86% of a 64-core machine."
                  items={[
                    { label: '0% serial (embarrassingly parallel)', sublabel: '1−p = 0.00', value: 64.0, displayValue: '64.0×', tone: 'ok' },
                    { label: '1% serial (fine-grained / lock-free)', sublabel: '1−p = 0.01', value: 39.2, displayValue: '39.2×', tone: 'teal' },
                    { label: '5% serial (light global lock)', sublabel: '1−p = 0.05', value: 15.4, displayValue: '15.4×', tone: 'accent' },
                    { label: '10% serial (contended queue)', sublabel: '1−p = 0.10', value: 8.8, displayValue: '8.8×', tone: 'warn' },
                    { label: '25% serial (coarse mutex)', sublabel: '1−p = 0.25', value: 3.8, displayValue: '3.8×', tone: 'danger' },
                    { label: '50% serial (giant lock)', sublabel: '1−p = 0.50', value: 2.0, displayValue: '2.0×', tone: 'danger' },
                  ]}
                />
              </Fragment>
            </div>
          ),
          notes: (
            <>
              <p>
                Gene Amdahl (1967) observed that if a fixed workload spends fraction <code>1 − p</code> in serialized
                work—such as threads queuing behind one shared mutex—adding CPU cores hits a hard wall of{' '}
                <MathFormula tex="1/(1-p)" />. Worse, real hardware locks add cache-line bouncing overhead (Chapter 3)
                that can drive throughput <em>downward</em> as cores increase!
              </p>
              <p>
                By contrast, <strong>Gustafson’s Law (1988)</strong> asks what happens when problem size scales with
                cores <code>P</code> (e.g., 64× larger simulation or independent HTTP requests with zero shared locks):
                scaled speedup grows as <MathFormula tex="S_{\text{scaled}}(P) = (1 - p) + P \cdot p" />.
              </p>
              <Callout kind="production" title="Historic Real-World Cliff: Python GIL & Linux Big Kernel Lock">
                A classic single-lock bottleneck is a global interpreter/kernel lock (like Python’s traditional GIL or
                Linux’s early Big Kernel Lock). Even on a 64-core host, CPU-bound threads serialize to ~1× speedup until
                the lock is sharded or removed (PEP 703 free-threaded CPython).
              </Callout>
            </>
          ),
          terms: ["Amdahl's Law"],
          references: [
            {
              label: 'Validity of the Single Processor Approach to Achieving Large Scale Computing Capabilities',
              authors: 'Amdahl, G. M.',
              venue: 'AFIPS Spring Joint Computer Conference',
              year: 1967,
            },
            {
              label: 'Reevaluating Amdahl’s Law',
              authors: 'Gustafson, J. L.',
              venue: 'Communications of the ACM, 31(5), pp. 532–533',
              year: 1988,
            },
          ],
        },
        {
          id: 'check-concurrency-vs-race',
          title: 'Diagnostic Check: Concurrency, Parallelism & Lost Updates',
          subtitle: 'Predict → Observe → Explain',
          tag: 'Retrieval Check · Section 1.1.1',
          takeaway:
            'Preemptive concurrency on 1 CPU core still interleaves RMW load-modify-store sequences, producing lost updates without parallel hardware.',
          visual: (
            <CheckQuestion
              scenario="Thread T1 and Thread T2 run counter++ (initial value = 10) concurrently on a SINGLE-core CPU under a preemptive OS."
              prompt="Can counter end at 11 instead of 12 on a single CPU core, and what fundamental distinction explains why?"
              options={[
                {
                  id: 'a',
                  label: 'No, because a single core runs only one instruction at a time',
                  detail: 'Hardware executes one thread per cycle, preventing any lost updates.',
                },
                {
                  id: 'b',
                  label: 'Yes, because concurrency interleaves RMW steps via preemption',
                  detail: 'If the OS swaps threads between LD and ST, one update overwrites.',
                },
                {
                  id: 'c',
                  label: 'No, because compiler registers isolate each thread stack safely',
                  detail: 'Local register caching stops threads from reading stale heap RAM.',
                },
                {
                  id: 'd',
                  label: 'Yes, because single-core CPUs execute two threads simultaneously',
                  detail: 'Simultaneous hardware execution races whenever counter is aligned.',
                },
              ]}
              correctId="b"
              explanation="Single-core execution lacks physical parallelism, but preemptive scheduling still provides concurrency: the OS can pause T1 right after LD r0, [counter] (r0 = 10), run T2 through LD/ADD/ST (writing 11), and resume T1 to run ADD/ST (overwriting with 11). Mutual exclusion is required even on 1 core."
            />
          ),
          notes: (
            <>
              <p>
                <strong>Walkthrough of the Interleaving Trap:</strong> Look at Option A vs. Option B: on a single CPU
                core, only one machine instruction runs per cycle, which creates an illusion of safety. However, the C
                statement <code>counter++</code> is <em>not</em> one machine instruction—as traced in the{' '}
                <code>StateTrace</code> earlier in this section, it expands to three steps: <code>LD</code> (load into
                register), <code>ADD</code> (increment register), and <code>ST</code> (store back to RAM).
              </p>
              <p>
                Whenever the OS timer interrupt preempts Thread 1 between <code>LD</code> and <code>ST</code>, Thread 2
                loads the same stale <code>10</code>, computes <code>11</code>, and writes it—and then Thread 1 resumes
                with its private register holding <code>10</code> and overwrites <code>11</code> again. Option C is
                actually backwards: compiler register caching makes races <em>worse</em> (causing dirty reads or infinite
                wait loops), not safer.
              </p>
            </>
          ),
        },
      ],
    },
    {
      id: 'software-mutual-exclusion-to-rmw',
      number: '1.1.2',
      title: 'Classical Mutual Exclusion, Space Bounds & Hardware Atomics',
      depth: 'mechanism',
      summary:
        'Build software locks from pure reads/writes (Peterson, Lamport’s Bakery), prove why they hit the Burns–Lynch Ω(N) register bound, adopt hardware atomic RMWs (TAS, FAA, CAS, LL/SC), and debunk C/C++ volatile.',
      prerequisites: [
        'Section 1.1.1 (Concurrency vs. Parallelism, RMW races, Mutual Exclusion axioms)',
      ],
      terms: [
        "Peterson's Algorithm",
        "Lamport's Bakery Algorithm",
        'Burns–Lynch Space Lower Bound',
        'Test-and-Set (TAS)',
        'Fetch-and-Add (FAA)',
        'Compare-and-Swap (CAS)',
        'Load-Linked / Store-Conditional (LL/SC)',
        'volatile (MMIO vs. Atomics)',
      ],
      slides: [
        {
          id: 'peterson-2-thread-walkthrough',
          title: 'Classical Software Mutual Exclusion: Peterson’s Algorithm (1981)',
          subtitle: 'Achieving 2-thread mutual exclusion and starvation-freedom using only ordinary reads and writes',
          tag: 'Mechanism · Software Lock',
          takeaway:
            'Peterson’s algorithm combines per-thread intent flags with a shared victim turn variable: whoever writes victim last waits, guaranteeing Mutual Exclusion and Starvation-Freedom (assuming Sequential Consistency).',
          visual: (
            <CodeWalkthrough
              title="Peterson’s 2-Thread Lock (Thread i ∈ {0, 1}, Peer j = 1 − i)"
              filename="peterson.c"
              language="c"
              code={`// Shared variables (assuming Sequential Consistency!)
bool flag[2] = { false, false };
int  victim  = 0;

void lock(int i) {
    int j = 1 - i;
    flag[i] = true;              // 1. Declare intent to enter
    victim  = i;                 // 2. Politely yield priority
    while (flag[j] && victim == i) {
        /* spin */               // 3. Wait if peer wants in & I yielded last
    }
}

void unlock(int i) {
    flag[i] = false;             // 4. Release intent
}`}
              steps={[
                {
                  title: '1. Declare Intent (flag[i] = true)',
                  lines: [7],
                  tag: 'Safety Setup',
                  explanation:
                    'Thread i announces it wants the Critical Section BEFORE checking peer flag[j]. If neither thread yields yet, flag[0] and flag[1] alone could deadlock if both spin—which is why victim is needed.',
                },
                {
                  title: '2. Yield Priority (victim = i)',
                  lines: [8],
                  tag: 'Tie-Breaker',
                  explanation:
                    'Thread i sets victim = i ("you go ahead if you also want in"). Because victim holds a single integer, one thread’s write to victim MUST occur last in sequential execution.',
                },
                {
                  title: '3. Wait Condition (flag[j] && victim == i)',
                  lines: [9, 10, 11],
                  tag: 'Proof of Safety',
                  explanation:
                    'Suppose both T0 and T1 are inside the CS. Each set flag=true before reading victim. If T1 wrote victim=1 last, then T1 sees victim==1 AND flag[0]==true, so T1 MUST spin—contradiction! Only T0 enters.',
                },
                {
                  title: '4. Release & Model Hypothesis',
                  lines: [14, 15, 16],
                  tag: 'Critical Assumption',
                  explanation:
                    'unlock() clears flag[i]=false, immediately unblocking peer j (Starvation-Free!). CRITICAL CAVEAT: This proof assumes Sequential Consistency—no compiler reordering or CPU store buffers (covered in Ch 2)!',
                },
              ]}
            />
          ),
          notes: (
            <>
              <p>
                Edsger Dijkstra (1965) published the first software mutual exclusion solution (simplified by Dekker), and
                Gary Peterson (1981) distilled the 2-thread construction to 4 lines. Verify all three axioms under an
                idealized memory model where every read and write hits shared memory immediately in program order:
              </p>
              <ul>
                <li>
                  <strong>Mutual Exclusion:</strong> Suppose both <code>T0</code> and <code>T1</code> enter. Without
                  loss of generality, let <code>T1</code> execute <code>victim = 1</code> <em>after</em> <code>T0</code>{' '}
                  executes <code>victim = 0</code>. When <code>T1</code> subsequently checks the <code>while</code>{' '}
                  guard, <code>flag[0]</code> is already <code>true</code> and <code>victim == 1</code>, so{' '}
                  <code>T1</code> cannot exit the loop until <code>T0</code> calls <code>unlock(0)</code>.
                </li>
                <li>
                  <strong>Starvation-Freedom:</strong> A stuck thread <code>i</code> only waits while{' '}
                  <code>flag[j] == true</code> and <code>victim == i</code>. Thread <code>j</code> can re-enter at
                  most once because re-calling <code>lock(j)</code> sets <code>victim = j</code>, handing the turn
                  back to <code>i</code>!
                </li>
              </ul>
              <Callout kind="pitfall" title="Why Peterson Breaks on Modern x86/ARM CPUs Without Fences">
                On real hardware, a CPU store buffer can delay <code>flag[i] = true</code> until <em>after</em> the
                CPU reads <code>flag[j]</code>—allowing both threads to read <code>false</code> and enter the Critical
                Section simultaneously! Chapter 2 explains exact memory barriers (<code>seq_cst</code> /{' '}
                <code>MFENCE</code>) needed to make Peterson hold on real silicon.
              </Callout>
            </>
          ),
          terms: ["Peterson's Algorithm"],
          references: [
            {
              label: 'Myths About the Mutual Exclusion Problem',
              authors: 'Peterson, G. L.',
              venue: 'Information Processing Letters, 12(3), pp. 115–116',
              year: 1981,
            },
            {
              label: 'Solution of a Problem in Concurrent Programming Control',
              authors: 'Dijkstra, E. W.',
              venue: 'Communications of the ACM, 8(9), p. 569',
              year: 1965,
            },
          ],
        },
        {
          id: 'lamport-bakery-n-threads',
          title: 'N-Thread Software Locks & The Burns–Lynch Ω(N) Space Bound',
          subtitle: 'Lamport’s Bakery algorithm gives FIFO fairness—but pure read/write locks cannot scale in space',
          tag: 'Mechanism · Lower Bound',
          fragments: 2,
          takeaway:
            'Lamport’s Bakery achieves N-thread FIFO mutual exclusion from reads/writes, but Burns & Lynch (1993) proved any R/W lock requires ≥ N distinct shared registers.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
              <BakeryTicketSvg />
              <div className="lab-grid-2">
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box">
                    <div className="panel-box-title">1. Bakery Tie-Breaking &amp; FIFO Bounded Waiting</div>
                    <p style={{ margin: 0, fontSize: '0.82rem', color: 'var(--text-secondary)' }}>
                      Threads draw ticket <code>number[i] = 1 + max(number)</code> inside a{' '}
                      <code>choosing[i]</code> guard. Ties in ticket value break by thread ID:{' '}
                      <code>(number[j], j) &lt; (number[i], i)</code>. No thread can be overtaken twice—giving{' '}
                      <strong>strict First-Come-First-Served (FCFS)</strong> fairness.
                    </p>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--danger-border)', minWidth: 0 }}>
                    <div className="panel-box-title" style={{ color: 'var(--danger)', textTransform: 'none' }}>
                      2. Burns–Lynch (1993) Space Lower Bound: Ω(N) Registers
                    </div>
                    <p style={{ margin: 0, fontSize: '0.82rem', color: 'var(--text-secondary)' }}>
                      Any deadlock-free mutual exclusion algorithm using <em>only</em> atomic reads and writes among{' '}
                      <code>N</code> threads requires <strong>at least N distinct shared registers</strong> (every
                      thread needs a register it can write without clobbering peers), plus <code>O(N)</code> scan
                      time per entry!
                    </p>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                Why did Lamport (1974) need <code>choosing[0..N-1]</code> in addition to <code>number[0..N-1]</code>?
                Suppose thread <code>T2</code> is in the middle of computing <code>1 + max(...)</code> when{' '}
                <code>T1</code> scans <code>number[2]</code>. Without <code>choosing[2]</code>, <code>T1</code> could
                see <code>number[2] == 0</code>, decide <code>T2</code> isn’t competing, enter the CS, and collide when{' '}
                <code>T2</code> later writes a smaller or equal ticket. Waiting for <code>choosing[j] == false</code>{' '}
                before comparing tickets ensures <code>T1</code> only compares completed doorway tickets—so remarkably,
                Bakery requires only <strong>safe</strong> (non-atomic) registers where concurrent reads of a changing
                value may return arbitrary bits! (Practical caveat: raw ticket numbers grow unboundedly unless reset
                when idle.)
              </p>
              <p>
                The <strong>Burns &amp; Lynch (1993)</strong> theorem explains why operating systems never implement locks
                using Peterson or Bakery algorithms: any solution built purely from atomic reads and writes must cover
                at least <code>N</code> distinct memory locations (otherwise an invisible waiting thread could have its
                sole flag overwritten by a newcomer, breaking mutual exclusion). Every lock acquisition would have to
                scan <code>O(N)</code> shared cache lines!
              </p>
              <Callout kind="research" title="Landmark Proof: Burns & Lynch (1993)">
                Using a covering-state indistinguishability argument, Burns and Lynch proved that <code>N</code>{' '}
                processes solving deadlock-free mutual exclusion with only atomic Read/Write registers require{' '}
                <MathFormula tex="\ge N" /> shared variables—establishing a tight lower bound broken only by hardware
                atomic RMW instructions.
              </Callout>
            </>
          ),
          terms: ["Lamport's Bakery Algorithm", 'Burns–Lynch Space Lower Bound'],
          references: [
            {
              label: 'A New Solution of Dijkstra’s Concurrent Programming Problem',
              authors: 'Lamport, L.',
              venue: 'Communications of the ACM, 17(8), pp. 453–455',
              year: 1974,
            },
            {
              label: 'Bounds on Shared Memory for Mutual Exclusion',
              authors: 'Burns, J. E. & Lynch, N. A.',
              venue: 'Information and Computation, 107(2), pp. 171–184',
              year: 1993,
            },
          ],
        },
        {
          id: 'hardware-atomic-rmw',
          title: 'Breaking the O(N) Wall: Hardware Atomic RMW Instructions',
          subtitle: 'One indivisible CPU instruction turns N-register locks into a single 4-byte word',
          tag: 'Mechanism · Hardware Primitives',
          fragments: 2,
          takeaway:
            'Hardware atomic RMWs (TAS, FAA, CAS, LL/SC) execute read+modify+write as one indivisible bus/cache operation, shrinking lock space from Ω(N) registers to O(1).',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
              <AtomicRmwTableSvg />
              <div className="lab-grid-2">
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box">
                    <div className="panel-box-title">1. How Hardware Makes RMW Indivisible</div>
                    <p style={{ margin: 0, fontSize: '0.82rem', color: 'var(--text-secondary)' }}>
                      Instead of letting another core interleave between <code>LD</code> and <code>ST</code>, the CPU
                      core acquires <strong>exclusive cache-line ownership</strong> (or locks the memory bus if
                      unaligned/uncacheable) for the duration of the RMW, completing the update atomically.
                    </p>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight" style={{ minWidth: 0 }}>
                  <div className="panel-box" style={{ borderColor: 'var(--ok-border)', minWidth: 0 }}>
                    <div className="panel-box-title" style={{ color: 'var(--ok)' }}>
                      2. O(1) Spinlock Example Using TAS or CAS
                    </div>
                    <p style={{ margin: 0, fontSize: '0.82rem', color: 'var(--text-secondary)' }}>
                      With <code>TAS(&amp;locked)</code>, 1,000 threads share a <strong>single bit</strong>:{' '}
                      <code>while (TAS(&amp;locked) == 1) {'{}'}</code> enters iff it flipped <code>0 → 1</code>.
                      Notice how <code>CAS</code> also powers lock-free updates without any lock at all (Topic 1.2)!
                    </p>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                Notice the crucial distinction between the two hardware families:
              </p>
              <ul>
                <li>
                  <strong>Direct RMW ISAs (x86-64, ARMv8.1+ LSE):</strong> Instructions like <code>LOCK XADD</code>{' '}
                  (Fetch-and-Add) or <code>LOCK CMPXCHG</code> (Compare-and-Swap) execute read-modify-write in a single
                  instruction. On modern ARMv8.1+, Large System Extensions (LSE) added single-instruction{' '}
                  <code>LDADDAL</code> and <code>CASAL</code> to eliminate multi-core retry storms.
                </li>
                <li>
                  <strong>Load-Linked / Store-Conditional (ARMv8.0, RISC-V):</strong> Split into a pair:{' '}
                  <code>LL</code> loads the value and arms a per-core cache-line reservation monitor; <code>SC</code>{' '}
                  commits the new value <em>only if</em> no other core invalidated that cache line in between (and can
                  fail spuriously on interrupts or false sharing).
                </li>
              </ul>
              <Callout kind="invariant" title="Principle vs. Hardware Encoding">
                Regardless of whether an ISA uses x86 <code>LOCK CMPXCHG</code> or ARM <code>CASAL</code>/<code>LL-SC</code>,
                the abstract synchronization power is identical: an atomic <code>CAS</code> has infinite Consensus Number
                (Section 1.2.2), whereas <code>TAS</code> and <code>FAA</code> have Consensus Number 2.
              </Callout>
            </>
          ),
          terms: [
            'Test-and-Set (TAS)',
            'Fetch-and-Add (FAA)',
            'Compare-and-Swap (CAS)',
            'Load-Linked / Store-Conditional (LL/SC)',
          ],
        },
        {
          id: 'volatile-myth-and-practitioner-bridge',
          title: 'Why C/C++ volatile Fails — & Verifying Atomics With Live Tooling',
          subtitle: 'volatile is for hardware device registers (MMIO), NOT threads; verify real atomics with objdump & TSan',
          tag: 'Mechanism · Production Bridge',
          fragments: 2,
          takeaway:
            'C/C++ volatile stops register caching but emits ZERO atomic RMWs or barriers—always use std::atomic / Rust AtomicU64 and verify with objdump and -fsanitize=thread.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
              <div className="lab-grid-2">
                <Fragment index={1} focusMode="highlight" style={{ minWidth: 0 }}>
                  <div className="panel-box" style={{ borderColor: 'var(--danger-border)', minWidth: 0 }}>
                    <div className="panel-box-title" style={{ color: 'var(--danger)' }}>
                      1. C/C++ volatile int x++ (BROKEN for Threads!)
                    </div>
                    <pre style={{ margin: '0 0 0.5rem', padding: '0.55rem', background: 'var(--bg-code)', borderRadius: 6, fontSize: '0.78rem', overflowX: 'auto' }}>
                      <code>{`// Compiled x86-64 (-O2) for volatile int x; x++;
mov eax, DWORD PTR [rip+x]   ; plain non-atomic LD
add eax, 1                   ; private register add
mov DWORD PTR [rip+x], eax   ; plain ST -> RACES!`}</code>
                    </pre>
                    <p style={{ margin: 0, fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                      <code>volatile</code> only tells the compiler: "do not elide or cache this load/store in a
                      register" (for Memory-Mapped I/O device registers or signal handlers). It is{' '}
                      <strong>undefined behavior</strong> for cross-thread synchronization in C11/C++11+.
                    </p>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight" style={{ minWidth: 0 }}>
                  <div className="panel-box" style={{ borderColor: 'var(--ok-border)', minWidth: 0 }}>
                    <div className="panel-box-title" style={{ color: 'var(--ok)' }}>
                      2. Real Atomics + Live CLI Verification
                    </div>
                    <pre style={{ margin: '0 0 0.5rem', padding: '0.55rem', background: 'var(--bg-code)', borderRadius: 6, fontSize: '0.78rem', overflowX: 'auto' }}>
                      <code>{`// std::atomic<int> x; x.fetch_add(1);
lock add DWORD PTR [rip+x], 1   # or lock xadd

# 1. Verify hardware instruction emitted:
objdump -d ./app | grep -E "lock (xadd|cmpxchg)"
# 2. Catch non-atomic data races dynamically:
clang++ -O2 -g -fsanitize=thread app.cpp -o app`}</code>
                    </pre>
                    <p style={{ margin: 0, fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                      Use <code>objdump -d</code> to confirm <code>lock xadd</code>/<code>lock cmpxchg</code> (or ARM64{' '}
                      <code>ldaddal</code>) and <strong>ThreadSanitizer</strong> (<code>-fsanitize=thread</code>) or{' '}
                      <code>perf lock contention -ab</code> to diagnose races and lock stalls in live binaries.
                    </p>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                Confusing <code>volatile</code> across languages is a classic systems interview and production trap:
              </p>
              <ul>
                <li>
                  <strong>C / C++ <code>volatile</code>:</strong> Designed strictly for <em>Memory-Mapped I/O (MMIO)</em>{' '}
                  hardware registers (where reading a status register twice has side effects) and{' '}
                  <code>sig_atomic_t</code> / <code>setjmp</code>. It emits <strong>no atomic RMW</strong> and{' '}
                  <strong>no CPU memory fences</strong> relative to non-volatile variables. Concurrent writes to a{' '}
                  <code>volatile</code> variable remain a formal Data Race (Undefined Behavior in C++11+).
                </li>
                <li>
                  <strong>Java / C# <code>volatile</code>:</strong> In the JVM Memory Model, <code>volatile</code>{' '}
                  <em>does</em> guarantee atomic single reads/writes with sequential-consistency ordering—<strong>but</strong>{' '}
                  <code>volatile count++</code> in Java <em>still</em> loses updates because <code>count++</code> compiles
                  to separate <code>getfield</code> + <code>iadd</code> + <code>putfield</code> bytecode instructions!
                  Java requires <code>AtomicInteger.incrementAndGet()</code>.
                </li>
              </ul>
              <Callout kind="production" title="Linux Kernel Rule: READ_ONCE() / WRITE_ONCE() & volatile Considered Harmful">
                Even in the Linux kernel, marking structs <code>volatile</code> is banned (see kernel docs{' '}
                <em>Why the "volatile" type class should not be used</em>). Kernel code uses explicit{' '}
                <code>atomic_t</code> / <code>READ_ONCE()</code> / <code>WRITE_ONCE()</code> primitives so barriers and
                atomicity live visibly at the access site, verifiable with KCSAN (Kernel Concurrency Sanitizer) or{' '}
                <code>objdump</code>.
              </Callout>
            </>
          ),
          terms: ['volatile (MMIO vs. Atomics)'],
        },
        {
          id: 'check-peterson-and-volatile',
          title: 'Diagnostic Check: Software Mutex Limits & volatile Myth',
          subtitle: 'Predict → Observe → Explain',
          tag: 'Retrieval Check · Section 1.1.2',
          takeaway:
            'volatile forces memory loads/stores to bypass register caching, but leaves read-modify-write sequences non-atomic—losing updates across threads.',
          visual: (
            <CheckQuestion
              scenario="In C++, an engineer marks a shared counter as volatile int ready_count = 0; and spawns 8 threads that each run ready_count++ 100,000 times."
              prompt="Why does ready_count still finish well below 800,000 on x86-64 and ARM64—even though volatile forces every access to touch memory?"
              options={[
                {
                  id: 'a',
                  label: 'volatile forces spin-waiting on a global kernel mutex lock',
                  detail: 'Mutex contention drops increments when 8 threads exceed N cores.',
                },
                {
                  id: 'b',
                  label: 'volatile emits LL/SC instructions that fail under contention',
                  detail: 'Failed store-conditionals silently discard increments on retry.',
                },
                {
                  id: 'c',
                  label: 'volatile only works on 64-bit integers and tears 32-bit ints',
                  detail: 'Half-written 32-bit stores corrupt the upper bytes on every add.',
                },
                {
                  id: 'd',
                  label: 'volatile prevents register caching but is NOT an atomic RMW',
                  detail: 'The CPU still executes separate LD, ADD, and ST, losing updates.',
                },
              ]}
              correctId="d"
              explanation="volatile tells the compiler not to cache ready_count in a CPU register across statements, which is meant for MMIO hardware registers. It does NOT emit LOCK XADD or CAS: ready_count++ still lowers to separate LD, ADD, and ST instructions, so concurrent threads overwrite each other's increments (and trigger Undefined Behavior under C++11+)."
            />
          ),
          notes: (
            <>
              <p>
                <strong>How to Read Each Distractor:</strong> In C/C++, <code>volatile</code> tells the compiler to
                re-read and re-write memory on every access instead of hoisting the value into a CPU register (which is
                designed for Memory-Mapped I/O hardware registers). Crucially, <code>volatile</code> does <em>not</em>{' '}
                emit a hardware <code>LOCK XADD</code> or <code>CAS</code> instruction, nor does it insert memory
                barriers.
              </p>
              <p>
                Therefore, <code>ready_count++</code> still compiles to three separate instructions (<code>mov</code>,{' '}
                <code>add</code>, <code>mov</code>), allowing 8 cores to load the same value and overwrite each other’s
                updates. Always use <code>std::atomic&lt;int&gt;</code> (or <code>AtomicI32</code> in Rust) and verify
                the emitted machine instructions with <code>objdump -d</code> and runtime safety with{' '}
                <code>-fsanitize=thread</code> (ThreadSanitizer).
              </p>
            </>
          ),
        },
      ],
    },
  ],
};
