import type { Topic } from '@/types/content';
import { Callout } from '@/components/Callout';
import {
  CheckQuestion,
  Derivation,
  Fragment,
  MathFormula,
} from '@/primitives';
import { RtosPriorityCeilingWcetLab } from './labs/RtosPriorityCeilingWcetLab';

function PriorityInversionDiagramSvg() {
  return (
    <svg
      viewBox="0 0 820 250"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 820, margin: '0 auto' }}
      role="img"
      aria-label="Timeline showing unbounded priority inversion where M preempts L while H waits on mutex S"
    >
      {/* Labels */}
      <text x="20" y="62" fontSize="12" fontWeight="700" fill="var(--danger)">H (Prio 3)</text>
      <text x="20" y="122" fontSize="12" fontWeight="700" fill="var(--warn)">M (Prio 2)</text>
      <text x="20" y="182" fontSize="12" fontWeight="700" fill="var(--teal)">L (Prio 1)</text>

      {/* Grid baseline */}
      <line x1="110" y1="58" x2="780" y2="58" stroke="var(--border)" strokeDasharray="3 3" />
      <line x1="110" y1="118" x2="780" y2="118" stroke="var(--border)" strokeDasharray="3 3" />
      <line x1="110" y1="178" x2="780" y2="178" stroke="var(--border)" strokeDasharray="3 3" />

      {/* L runs & acquires mutex */}
      <rect x="120" y="160" width="120" height="34" rx="5" fill="var(--teal)" />
      <text x="180" y="181" textAnchor="middle" fontSize="10.5" fontWeight="700" fill="#fff">L takes S</text>

      {/* H wakes and immediately blocks */}
      <rect x="240" y="40" width="40" height="34" rx="5" fill="var(--danger)" />
      <text x="260" y="61" textAnchor="middle" fontSize="10" fontWeight="700" fill="#fff">H</text>
      <rect x="280" y="40" width="280" height="34" rx="5" fill="var(--danger-soft)" stroke="var(--danger)" strokeDasharray="5 3" strokeWidth="1.5" />
      <text x="420" y="61" textAnchor="middle" fontSize="11" fontWeight="700" fill="var(--danger)">H BLOCKED waiting for S!</text>

      {/* M preempts L! */}
      <rect x="300" y="100" width="210" height="34" rx="5" fill="var(--warn)" />
      <text x="405" y="121" textAnchor="middle" fontSize="11" fontWeight="700" fill="#fff">M preempts L (no lock!)</text>

      {/* L finishes critical section */}
      <rect x="510" y="160" width="50" height="34" rx="5" fill="var(--teal)" />
      <text x="535" y="181" textAnchor="middle" fontSize="10" fontWeight="700" fill="#fff">rel S</text>

      {/* H resumes */}
      <rect x="560" y="40" width="120" height="34" rx="5" fill="var(--danger)" />
      <text x="620" y="61" textAnchor="middle" fontSize="10.5" fontWeight="700" fill="#fff">H runs & ends</text>

      {/* Annotation bracket */}
      <line x1="280" y1="214" x2="560" y2="214" stroke="var(--danger)" strokeWidth="2" />
      <line x1="280" y1="208" x2="280" y2="220" stroke="var(--danger)" strokeWidth="2" />
      <line x1="560" y1="208" x2="560" y2="220" stroke="var(--danger)" strokeWidth="2" />
      <text x="420" y="236" textAnchor="middle" fontSize="11" fontWeight="700" fill="var(--danger)">
        Unbounded Inversion Window = L's lock + ALL M-priority jobs
      </text>
    </svg>
  );
}

export const priorityProtocolsAndWcetTopic: Topic = {
  id: 'priority-protocols-and-wcet',
  number: '6.2',
  title: 'Priority Inheritance, Ceiling Protocols, WCET & Stack Watermarking',
  summary:
    'Preventing unbounded priority inversion with PIP and PCP, bounding worst-case execution time and response time mathematically, verifying stacks with watermarks, and experimenting in the live Gantt simulator.',
  status: 'ready',
  sections: [
    {
      id: 'emb-06-sec-03',
      number: '6.2.1',
      title: 'Priority Inversion, PIP & Priority Ceiling Protocol (PCP)',
      depth: 'mechanism',
      summary:
        'Why a medium-priority task can starve the highest-priority task forever, and how PIP and PCP cap blocking time mathematically.',
      terms: ['Priority Inversion', 'PIP', 'PCP', 'ICPP', 'Blocking Bound', 'Deadlock Freedom'],
      slides: [
        {
          id: 'emb-06-s10',
          title: 'The Classic Three-Task Priority Inversion Trap',
          subtitle: 'Sharing one mutex between high and low priority lets unrelated medium work hijack the CPU',
          tag: 'Failure Mode',
          visual: <PriorityInversionDiagramSvg />,
          notes: (
            <div>
              <p>
                Here are the three ingredients of the infamous <strong>unbounded priority inversion</strong> bug (the
                exact bug that repeatedly reset the Mars Pathfinder rover in 1997):
              </p>
              <ul>
                <li>Task <strong>L</strong> (Low, priority 1) acquires mutex <code>S</code>.</li>
                <li>Task <strong>H</strong> (High, priority 3) wakes up, needs <code>S</code>, and blocks.</li>
                <li>
                  Task <strong>M</strong> (Medium, priority 2) wakes up. It does <em>not</em> touch <code>S</code>, yet
                  because 2 &gt; 1 it preempts <strong>L</strong> — keeping <strong>H</strong> frozen until every
                  medium task finishes!
                </li>
              </ul>
            </div>
          ),
        },
        {
          id: 'emb-06-s11',
          title: 'Two Fixes: Priority Inheritance (PIP) vs. Priority Ceiling (PCP)',
          subtitle: 'Boosting the lock holder eliminates interference from medium-priority tasks',
          tag: 'Protocols',
          fragments: 1,
          visual: (
            <div style={{ display: 'grid', gap: '0.75rem' }}>
              <div className="lab-grid-2">
                <div className="panel-box" style={{ borderColor: 'var(--accent-border)' }}>
                  <div className="panel-box-title" style={{ textTransform: 'none' }}>Priority Inheritance Protocol (PIP)</div>
                  <p style={{ margin: 0, fontSize: '0.85rem', lineHeight: 1.55 }}>
                    <strong>Rule:</strong> Whenever a high-priority task <em>H</em> blocks waiting for mutex{' '}
                    <code>S</code>, the kernel temporarily boosts the owner <em>L</em> to <code>prio(H)</code> until{' '}
                    <em>L</em> releases <code>S</code>.
                  </p>
                  <ul style={{ margin: '0.45rem 0 0', paddingLeft: '1.1rem', fontSize: '0.81rem', lineHeight: 1.5 }}>
                    <li>Used by default in FreeRTOS mutexes (<code>xSemaphoreCreateMutex</code>).</li>
                    <li><strong>Caveat:</strong> Does <em>not</em> prevent deadlocks or chained blocking across multiple locks.</li>
                  </ul>
                </div>
                <div className="panel-box" style={{ borderColor: 'var(--ok-border)' }}>
                  <div className="panel-box-title" style={{ textTransform: 'none' }}>Priority Ceiling Protocol (PCP / ICPP)</div>
                  <p style={{ margin: 0, fontSize: '0.85rem', lineHeight: 1.55 }}>
                    <strong>Rule:</strong> Every mutex <code>S</code> is tagged with ceiling{' '}
                    <code>C(S) = max priority of any task that ever locks S</code>. Under Immediate Ceiling (ICPP),{' '}
                    <em>L</em> jumps straight to <code>C(S)</code> the instant it acquires <code>S</code>.
                  </p>
                  <ul style={{ margin: '0.45rem 0 0', paddingLeft: '1.1rem', fontSize: '0.81rem', lineHeight: 1.5 }}>
                    <li>Used in AUTOSAR OS, Ada Ravenscar, and RTIC (Rust).</li>
                    <li><strong>Guarantee:</strong> Zero deadlocks and at most <strong>one</strong> blocking critical section!</li>
                  </ul>
                </div>
              </div>
              <Fragment index={1}>
                <Callout kind="pitfall" title="Binary Semaphore != Mutex in FreeRTOS">
                  In FreeRTOS, a <strong>binary semaphore</strong> has <em>no ownership</em> and <em>no priority inheritance</em>.
                  Always use a <strong>mutex</strong> for shared resource protection — reserve binary semaphores strictly
                  for ISR-to-task signaling.
                </Callout>
              </Fragment>
            </div>
          ),
          notes: (
            <div>
              <p>
                Notice the subtle elegance of Immediate Ceiling Priority Protocol (ICPP): if a low-priority task holds
                a mutex whose ceiling equals <code>prio(H)</code>, it can never even be preempted by <code>H</code>{' '}
                while holding that lock. That means <code>H</code> can block at most once — right at its own release —
                for at most one critical section length.
              </p>
            </div>
          ),
        },
        {
          id: 'emb-06-s12',
          title: 'Interactive Lab: Watch PIP & PCP Rescue a Deadline',
          subtitle: 'Compare naive locking, PIP, and PCP on the live 1 ms Gantt chart and stack watermark bar',
          tag: 'Interactive Lab',
          visual: <RtosPriorityCeilingWcetLab />,
          notes: (
            <div>
              <p>Try these three experiments in the lab above:</p>
              <ol>
                <li>
                  Click <strong>No Protocol (Naive)</strong> and drag <strong>C_M</strong> up to 8 ms — watch task{' '}
                  <strong>H</strong> get crushed past its 10 ms deadline by task <strong>M</strong>!
                </li>
                <li>
                  Switch to <strong>Priority Inheritance (PIP)</strong> — at t = 2 ms, <strong>L</strong> jumps to{' '}
                  <code>L*</code> (priority 3), finishes its critical section, and releases mutex S before M can run.
                </li>
                <li>
                  Switch to <strong>Priority Ceiling (PCP)</strong> — <strong>L</strong> rises to ceiling 3 immediately
                  at t = 1 ms when it takes the lock, reducing context switches even further.
                </li>
              </ol>
            </div>
          ),
        },
      ],
    },
    {
      id: 'emb-06-sec-04',
      number: '6.2.2',
      title: 'WCET, Rate-Monotonic Analysis & Stack Watermarking',
      depth: 'internals',
      summary:
        'Bounding worst-case execution time, proving deadline guarantees with Response-Time Analysis (RTA), and catching stack overflows before shipping.',
      terms: ['WCET', 'BCET', 'RMS', 'Liu-Layland Bound', 'RTA', 'Stack Watermarking', '0xA5'],
      slides: [
        {
          id: 'emb-06-s13',
          title: 'Measuring WCET: Why Average Benchmarks Lie',
          subtitle: 'Caches, flash wait states, and branch predictors create wide gaps between typical and worst case',
          tag: 'Timing Bounds',
          visual: (
            <div style={{ display: 'grid', gap: '0.75rem' }}>
              <div className="panel-box">
                <div className="panel-box-title" style={{ textTransform: 'none' }}>Execution-Time Distribution Variables</div>
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, minmax(0, 1fr))', gap: '0.75rem' }}>
                  <div style={{ minWidth: 0 }}>
                    <MathFormula tex="C_i = \text{WCET}_i \ge \max_{\text{inputs, HW state}} t_{\text{exec}}" display />
                    <p style={{ margin: 0, fontSize: '0.82rem', color: 'var(--text-muted)' }}>
                      <strong>C_i (WCET):</strong> Upper bound on task <em>i</em> runtime alone, including cold I-cache,
                      worst branch path, and flash prefetch misses.
                    </p>
                  </div>
                  <div style={{ minWidth: 0 }}>
                    <MathFormula tex="U = \sum_{i=1}^{n} \frac{C_i}{T_i}" display />
                    <p style={{ margin: 0, fontSize: '0.82rem', color: 'var(--text-muted)' }}>
                      <strong>U (CPU Utilization):</strong> Fraction of CPU busy across all <em>n</em> periodic tasks
                      with period <em>T_i</em> and worst-case runtime <em>C_i</em>.
                    </p>
                  </div>
                </div>
              </div>
              <Callout kind="research" title="Static vs. Measurement-Based WCET (2024-2026)">
                Safety teams pair <strong>static abstract interpretation</strong> (e.g. AbsInt aiT modeling CPU
                pipelines) with <strong>on-target hardware trace</strong> (ARM ETM / DWT <code>CYCCNT</code> cycle
                counter) plus a 15–30% engineering margin. High-water measurement alone can miss an untested cache
                eviction path!
              </Callout>
            </div>
          ),
          notes: (
            <div>
              <p>
                Two equations anchor real-time scheduling theory. Always read <code>C_i</code> as worst-case compute
                time and <code>T_i</code> as the minimum time between task releases (its period).
              </p>
              <p>
                On a modern MCU with instruction cache and flash accelerators (like STM32 ART), disabling prefetch can
                paradoxically shrink the gap between average time and WCET — making timing easier to prove!
              </p>
            </div>
          ),
        },
        {
          id: 'emb-06-s14',
          title: 'Step-by-Step Proof: Liu-Layland Bound & Response-Time Analysis',
          subtitle: 'Checking mathematically whether every task finishes before its deadline D_i',
          tag: 'Formal Derivation',
          visual: (
            <Derivation
              title="Rate-Monotonic Schedulability & Exact Response-Time Recurrence"
              revealAllByDefault={false}
              steps={[
                {
                  label: 'Assign Rate-Monotonic Priorities (RMS)',
                  tex: 'T_1 < T_2 < \\dots < T_n \\implies P_1 > P_2 > \\dots > P_n',
                  note: 'Shorter period T_i always gets higher fixed priority P_i (optimal among fixed-priority policies when D_i = T_i).',
                },
                {
                  label: 'Quick Sufficient Check (Liu-Layland 1973)',
                  tex: 'U = \\sum_{i=1}^{n} \\frac{C_i}{T_i} \\le n\\left(2^{1/n} - 1\\right) \\xrightarrow{n\\to\\infty} \\ln 2 \\approx 69.3\\%',
                  note: 'For n=3 tasks the bound is 77.98%. Passing guarantees all deadlines met (assuming zero blocking).',
                },
                {
                  label: 'Exact Fixed-Point Response Time (with Blocking B_i)',
                  tex: 'R_i^{(k+1)} = C_i + B_i + \\sum_{j \\in hp(i)} \\left\\lceil \\frac{R_i^{(k)}}{T_j} \\right\\rceil C_j',
                  note: 'R_i is worst-case response time of task i; B_i is max PCP/PIP blocking from lower-priority tasks; hp(i) are higher-priority tasks.',
                },
                {
                  label: 'Deadline Verdict',
                  tex: 'R_i^* \\le D_i \\quad \\forall i \\in \\{1, \\dots, n\\}',
                  note: 'Iterate from R_i^(0) = C_i + B_i until R_i stops growing. If converged R_i* <= D_i for all tasks, the system is provably schedulable!',
                },
              ]}
            />
          ),
          notes: (
            <div>
              <p>
                Step through the derivation one beat at a time. Liu-Layland is fast and conservative: even if utilization
                hits 85% (above 69.3%), your task set may <em>still</em> meet every deadline if periods are harmonic
                (like 10 ms, 20 ms, 40 ms). That is why senior embedded engineers run the exact{' '}
                <strong>Response-Time Analysis (RTA)</strong> recurrence in step 3, which includes mutex blocking{' '}
                <code>B_i</code>.
              </p>
            </div>
          ),
        },
        {
          id: 'emb-06-s15',
          title: 'Stack Watermarking & Retrieval Check',
          subtitle: 'Painting stacks with 0xA5A5A5A5 catches silent corruption long before field deployment',
          tag: 'Verification',
          fragments: 1,
          visual: (
            <div style={{ display: 'grid', gap: '0.75rem' }}>
              <div className="panel-box">
                <div className="panel-box-title" style={{ textTransform: 'none' }}>How Stack Watermarking Works</div>
                <p style={{ margin: 0, fontSize: '0.85rem', lineHeight: 1.55 }}>
                  At task creation, FreeRTOS (<code>uxTaskGetStackHighWaterMark</code>) and Zephyr fill the entire stack
                  array with a magic byte pattern (typically <code>0xA5</code> or <code>0xAA</code>). During stress
                  testing, the kernel scans upward from the bottom of the stack to count untouched magic words —
                  revealing the exact minimum headroom left. Keep <strong>at least 20% spare margin</strong> and arm an
                  MPU 32-byte NO-ACCESS guard page at the stack floor!
                </p>
              </div>
              <Fragment index={1}>
                <CheckQuestion
                  prompt="Under Immediate Ceiling Priority Protocol (ICPP), Task H (prio 3) and Task L (prio 1) share mutex S (max critical section 2 ms). Unrelated Task M (prio 2, WCET 9 ms) runs periodically. What is the maximum blocking time B_H that Task L and Task M can impose on Task H?"
                  options={[
                    { id: 'a', label: '11 ms (L critical section + M full execution)' },
                    { id: 'b', label: '0 ms (H can never block on a mutex)' },
                    { id: 'c', label: '2 ms (at most one critical section of L; M cannot preempt L)' },
                    { id: 'd', label: 'Unbounded whenever M arrives faster than H' },
                  ]}
                  correctId="c"
                  explanation="Under ICPP, mutex S has ceiling 3. The moment L acquires S it runs at priority 3, so M (priority 2) cannot preempt it. Therefore H waits at most 2 ms — one critical section of L."
                />
              </Fragment>
            </div>
          ),
          notes: (
            <div>
              <p>
                Notice how watermarking alone only catches overflows that <em>actually happened during testing</em>. An
                ARM MPU guard page turns any unexpected overflow into an instant, debuggable MemManage fault (Chapter
                10) instead of silently corrupting an adjacent task's TCB!
              </p>
            </div>
          ),
        },
      ],
    },
  ],
};
