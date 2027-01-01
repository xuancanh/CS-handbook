import type { Topic } from '@/types/content';
import { Callout } from '@/components/Callout';
import {
  CheckQuestion,
  CodeWalkthrough,
  Derivation,
  Fragment,
  MathFormula,
  SequenceDiagram,
} from '@/primitives';
import { LinearizabilityHistoryLab } from './labs/LinearizabilityHistoryLab';

function HistoryTimelineSvg() {
  return (
    <svg
      viewBox="0 0 820 198"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 820, margin: '0 auto' }}
      role="img"
      aria-label="Concurrent execution history showing operation intervals [invocation, response] across T1 and T2, with overlapping concurrent operations versus real-time precedence"
    >
      <defs>
        <marker id="hist-arr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--ok)" />
        </marker>
      </defs>

      <rect x="14" y="10" width="792" height="178" rx="10" fill="var(--bg-elevated)" stroke="var(--border-strong)" strokeWidth="1.5" />
      <text x="30" y="33" fontSize="12" fontWeight="700" fill="var(--text)">
        Concurrent History H: Operations Span Real-Time Intervals [inv(op), res(op)]
      </text>

      {/* Thread lanes */}
      <line x1="88" y1="74" x2="782" y2="74" stroke="var(--border-strong)" />
      <line x1="88" y1="128" x2="782" y2="128" stroke="var(--border-strong)" />
      <rect x="26" y="61" width="52" height="26" rx="5" fill="var(--bg-subtle)" stroke="var(--border-strong)" />
      <text x="52" y="78" textAnchor="middle" fontSize="11" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">T1</text>
      <rect x="26" y="115" width="52" height="26" rx="5" fill="var(--bg-subtle)" stroke="var(--border-strong)" />
      <text x="52" y="132" textAnchor="middle" fontSize="11" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">T2</text>

      {/* op1 on T1 */}
      <rect x="118" y="58" width="210" height="32" rx="6" fill="var(--accent-soft)" stroke="var(--accent)" strokeWidth="1.7" />
      <text x="223" y="78" textAnchor="middle" fontSize="11" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
        op1: enq(A) [t=1..4]
      </text>

      {/* op2 on T2 overlapping op1 */}
      <rect x="210" y="112" width="220" height="32" rx="6" fill="var(--teal-soft)" stroke="var(--teal)" strokeWidth="1.7" />
      <text x="320" y="132" textAnchor="middle" fontSize="11" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
        op2: enq(B) [t=2.5..5.5]
      </text>

      {/* Overlap brace */}
      <rect x="210" y="92" width="118" height="16" rx="4" fill="var(--warn-soft)" stroke="var(--warn-border)" />
      <text x="269" y="103" textAnchor="middle" fontSize="9.2" fontWeight="700" fill="var(--warn)">
        OVERLAP (concurrent!)
      </text>

      {/* op3 on T1 strictly after op1 and op2 */}
      <rect x="520" y="58" width="236" height="32" rx="6" fill="var(--ok-soft)" stroke="var(--ok)" strokeWidth="1.7" />
      <text x="638" y="78" textAnchor="middle" fontSize="11" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
        op3: deq() → A [t=7..10]
      </text>

      {/* Real-time precedence arrow */}
      <path d="M 430 128 C 474 128, 474 74, 514 74" fill="none" stroke="var(--ok)" strokeWidth="2" markerEnd="url(#hist-arr)" />
      <text x="476" y="114" textAnchor="middle" fontSize="9.6" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--ok)">
        op2 ≺_H op3
      </text>

      <text x="410" y="172" textAnchor="middle" fontSize="10.4" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        res(op2)=5.5 &lt; inv(op3)=7 ⇒ op2 strictly precedes op3 (op2 ≺_H op3) · Concurrent ops may take effect in either order
      </text>
    </svg>
  );
}

function LocalityCompositionSvg() {
  return (
    <svg
      viewBox="0 0 820 206"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 820, margin: '0 auto' }}
      role="img"
      aria-label="Comparison showing Sequential Consistency fails compositionality across two objects X and Y while Linearizability satisfies the Locality Theorem"
    >
      {/* Left: SC Fails Compositionality */}
      <rect x="14" y="10" width="386" height="186" rx="10" fill="var(--bg-elevated)" stroke="var(--danger-border)" strokeWidth="1.6" />
      <text x="30" y="32" fontSize="11.8" fontWeight="700" fill="var(--danger)">
        A. Sequential Consistency Is NOT Compositional
      </text>
      <text x="30" y="49" fontSize="10" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        T1: W(X,1) [1..3] ; R(Y)→0 [5..8] | T2: W(Y,1) [1..3] ; R(X)→0 [5..8]
      </text>

      <rect x="30" y="64" width="166" height="58" rx="7" fill="var(--ok-soft)" stroke="var(--ok-border)" />
      <text x="113" y="83" textAnchor="middle" fontSize="10.8" fontWeight="700" fill="var(--ok)">H|X Alone: SC ✓</text>
      <text x="113" y="101" textAnchor="middle" fontSize="9.8" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        T2:R(X)=0 → T1:W(X,1)
      </text>
      <text x="113" y="114" textAnchor="middle" fontSize="9.2" fill="var(--text-muted)">(ignores wall clock)</text>

      <rect x="216" y="64" width="166" height="58" rx="7" fill="var(--ok-soft)" stroke="var(--ok-border)" />
      <text x="299" y="83" textAnchor="middle" fontSize="10.8" fontWeight="700" fill="var(--ok)">H|Y Alone: SC ✓</text>
      <text x="299" y="101" textAnchor="middle" fontSize="9.8" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        T1:R(Y)=0 → T2:W(Y,1)
      </text>
      <text x="299" y="114" textAnchor="middle" fontSize="9.2" fill="var(--text-muted)">(ignores wall clock)</text>

      <rect x="30" y="134" width="352" height="48" rx="7" fill="var(--danger-soft)" stroke="var(--danger-border)" />
      <text x="206" y="154" textAnchor="middle" fontSize="10.6" fontWeight="700" fill="var(--danger)">
        Combined H (X + Y): CYCLE! NOT SC ✗
      </text>
      <text x="206" y="171" textAnchor="middle" fontSize="9.8" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        W(X,1) →_po R(Y)=0 → W(Y,1) →_po R(X)=0 → W(X,1)
      </text>

      {/* Right: Linearizability Locality Theorem */}
      <rect x="420" y="10" width="386" height="186" rx="10" fill="var(--bg-elevated)" stroke="var(--ok)" strokeWidth="1.7" />
      <text x="436" y="32" fontSize="11.8" fontWeight="700" fill="var(--ok)">
        B. Linearizability Locality Theorem (1990)
      </text>
      <text x="436" y="49" fontSize="10" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        H is linearizable ⟺ ∀ object x, subhistory H|x is linearizable
      </text>

      <rect x="436" y="64" width="354" height="58" rx="7" fill="var(--accent-soft)" stroke="var(--accent-border)" />
      <text x="613" y="84" textAnchor="middle" fontSize="11" fontWeight="700" fill="var(--accent)">
        Why Locality Holds: Real-Time Points Embed Directly
      </text>
      <text x="613" y="102" textAnchor="middle" fontSize="9.2" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        Each H|x gives t* ∈ [inv, res] on ONE global clock!
      </text>
      <text x="613" y="116" textAnchor="middle" fontSize="9.1" fill="var(--text-muted)">
        Sorting all timestamps preserves H|x &amp; program order
      </text>

      <rect x="436" y="134" width="354" height="48" rx="7" fill="var(--ok-soft)" stroke="var(--ok-border)" />
      <text x="613" y="154" textAnchor="middle" fontSize="10.6" fontWeight="700" fill="var(--ok)">
        Modular Engineering Payoff
      </text>
      <text x="613" y="171" textAnchor="middle" fontSize="9.3" fill="var(--text-secondary)">
        Compose verified queues, counters &amp; maps with zero re-proof!
      </text>
    </svg>
  );
}

function ConsensusObjectSvg() {
  return (
    <svg
      viewBox="0 0 820 176"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 820, margin: '0 auto' }}
      role="img"
      aria-label="N asynchronous threads proposing values into a wait-free consensus object that forces all non-faulty threads to decide the exact same proposed value"
    >
      <defs>
        <marker id="con-arr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--accent)" />
        </marker>
        <marker id="con-arr-ok" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--ok)" />
        </marker>
      </defs>

      {[
        { id: 'T0', prop: 'propose(v₀ = 42)', y: 18, crashed: false },
        { id: 'T1', prop: 'propose(v₁ = 99)', y: 68, crashed: true },
        { id: 'T2', prop: 'propose(v₂ = 17)', y: 118, crashed: false },
      ].map((t) => (
        <g key={t.id}>
          <rect
            x="20"
            y={t.y}
            width="206"
            height="40"
            rx="7"
            fill={t.crashed ? 'var(--danger-soft)' : 'var(--accent-soft)'}
            stroke={t.crashed ? 'var(--danger)' : 'var(--accent)'}
            strokeWidth="1.6"
          />
          <text x="123" y={t.y + 17} textAnchor="middle" fontSize="11" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
            {t.id}: {t.prop}
          </text>
          <text x="123" y={t.y + 32} textAnchor="middle" fontSize="9.5" fill={t.crashed ? 'var(--danger)' : 'var(--text-muted)'}>
            {t.crashed ? 'May crash / pause mid-execution!' : 'Async speed (no timing bounds)'}
          </text>
          <line x1="226" y1={t.y + 20} x2="310" y2="88" stroke="var(--accent)" strokeWidth="1.8" markerEnd="url(#con-arr)" />
        </g>
      ))}

      <rect x="316" y="34" width="218" height="108" rx="12" fill="var(--purple-soft)" stroke="var(--purple)" strokeWidth="2" />
      <text x="425" y="64" textAnchor="middle" fontSize="12.5" fontWeight="700" fill="var(--purple)">
        N-Thread Consensus
      </text>
      <text x="425" y="84" textAnchor="middle" fontSize="10.5" fontFamily="var(--font-mono)" fill="var(--text)">
        decide(vᵢ) → same v*
      </text>
      <text x="425" y="106" textAnchor="middle" fontSize="9.6" fill="var(--text-secondary)">
        Built from shared object O
      </text>
      <text x="425" y="122" textAnchor="middle" fontSize="9.6" fill="var(--text-secondary)">
        + atomic R/W registers
      </text>

      <line x1="534" y1="88" x2="588" y2="46" stroke="var(--ok)" strokeWidth="2" markerEnd="url(#con-arr-ok)" />
      <line x1="534" y1="88" x2="588" y2="130" stroke="var(--ok)" strokeWidth="2" markerEnd="url(#con-arr-ok)" />

      <rect x="594" y="24" width="206" height="46" rx="8" fill="var(--ok-soft)" stroke="var(--ok)" strokeWidth="1.7" />
      <text x="697" y="44" textAnchor="middle" fontSize="11.2" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--ok)">
        T0 decides 42
      </text>
      <text x="697" y="60" textAnchor="middle" fontSize="9.6" fill="var(--text-secondary)">
        in bounded own steps
      </text>

      <rect x="594" y="106" width="206" height="46" rx="8" fill="var(--ok-soft)" stroke="var(--ok)" strokeWidth="1.7" />
      <text x="697" y="126" textAnchor="middle" fontSize="11.2" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--ok)">
        T2 decides 42
      </text>
      <text x="697" y="142" textAnchor="middle" fontSize="9.6" fill="var(--text-secondary)">
        identical valid value!
      </text>
    </svg>
  );
}

function ConsensusHierarchySvg() {
  const tiers = [
    {
      cn: 'CN = ∞',
      objs: 'CAS (CMPXCHG), LL/SC, Mem-to-Mem Swap, Queue + peek()',
      power: 'Universal: implements ANY sequential object wait-free for N threads',
      tone: 'ok' as const,
    },
    {
      cn: 'CN = 2m − 2',
      objs: 'm-Register Simultaneous Assignment (for m > 1)',
      power: 'Intermediate algebraic step; rare in commercial CPU ISAs',
      tone: 'purple' as const,
    },
    {
      cn: 'CN = 2',
      objs: 'Test-and-Set (TAS), Swap, Fetch-and-Add (FAA), FIFO Queue, Stack',
      power: 'Solves 2 threads wait-free; impossible for 3+ threads without CAS',
      tone: 'accent' as const,
    },
    {
      cn: 'CN = 1',
      objs: 'Atomic Read / Write Registers (loads & stores only)',
      power: 'Weakest: cannot even solve 2-thread wait-free consensus (FLP/Loui–Abu-Amara)',
      tone: 'danger' as const,
    },
  ];

  return (
    <svg
      viewBox="0 0 840 250"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 840, margin: '0 auto' }}
      role="img"
      aria-label="Herlihy's Consensus Hierarchy showing Consensus Numbers 1, 2, 2m-2, and infinity and the Universal Construction"
    >
      <rect x="14" y="8" width="812" height="234" rx="10" fill="var(--bg-elevated)" stroke="var(--border-strong)" strokeWidth="1.5" />
      <text x="30" y="30" fontSize="12" fontWeight="700" fill="var(--text)">
        Herlihy’s Consensus Hierarchy (TOPLAS 1991): Strictly Ordered Synchronization Power
      </text>

      {tiers.map((t, idx) => {
        const y = 42 + idx * 48;
        const fill =
          t.tone === 'ok'
            ? 'var(--ok-soft)'
            : t.tone === 'purple'
            ? 'var(--purple-soft)'
            : t.tone === 'accent'
            ? 'var(--accent-soft)'
            : 'var(--danger-soft)';
        const stroke =
          t.tone === 'ok'
            ? 'var(--ok)'
            : t.tone === 'purple'
            ? 'var(--purple)'
            : t.tone === 'accent'
            ? 'var(--accent)'
            : 'var(--danger)';
        return (
          <g key={t.cn} transform={`translate(26, ${y})`}>
            <rect x="0" y="0" width="788" height="42" rx="6" fill={fill} stroke={stroke} strokeWidth="1.5" />
            <text x="12" y="25" fontSize="11.5" fontWeight="800" fontFamily="var(--font-mono)" fill={stroke}>
              {t.cn}
            </text>
            <text x="118" y="17" fontSize="10.6" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
              {t.objs}
            </text>
            <text x="118" y="34" fontSize="9.8" fill="var(--text-secondary)">
              {t.power}
            </text>
          </g>
        );
      })}
    </svg>
  );
}

function ProgressHierarchySvg() {
  const levels = [
    {
      name: 'Wait-Free',
      cat: 'Non-Blocking (Strongest)',
      desc: 'EVERY thread completes its op in a bounded number of its own steps (no starvation, even if peers crash).',
      tone: 'ok' as const,
    },
    {
      name: 'Lock-Free',
      cat: 'Non-Blocking',
      desc: 'SYSTEM-WIDE progress: at least one running thread finishes in finite steps (an unlucky thread may retry CAS).',
      tone: 'teal' as const,
    },
    {
      name: 'Obstruction-Free',
      cat: 'Non-Blocking (Weakest)',
      desc: 'SOLO progress: a thread finishes in finite steps if all competing threads pause (may livelock under contention).',
      tone: 'accent' as const,
    },
    {
      name: 'Starvation-Free',
      cat: 'Blocking (Requires Live Peers)',
      desc: 'Every caller enters CS assuming the OS schedules lock-holders fairly and no holder crashes inside CS.',
      tone: 'warn' as const,
    },
    {
      name: 'Deadlock-Free',
      cat: 'Blocking (Weakest)',
      desc: 'Some caller enters CS assuming no lock-holder crashes; individual callers may still starve indefinitely.',
      tone: 'danger' as const,
    },
  ];

  return (
    <svg
      viewBox="0 0 860 278"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 860, margin: '0 auto' }}
      role="img"
      aria-label="Five-tier Progress Hierarchy from strongest Wait-Free down through Lock-Free, Obstruction-Free, Starvation-Free, and Deadlock-Free"
    >
      <rect x="14" y="8" width="832" height="262" rx="10" fill="var(--bg-elevated)" stroke="var(--border-strong)" strokeWidth="1.5" />
      <text x="30" y="29" fontSize="11.8" fontWeight="700" fill="var(--text)">
        Progress Guarantees Spectrum: Wait-Free ⊂ Lock-Free ⊂ Obstruction-Free (vs. Blocking Locks)
      </text>

      {levels.map((lvl, idx) => {
        const y = 40 + idx * 45;
        const fill =
          lvl.tone === 'ok'
            ? 'var(--ok-soft)'
            : lvl.tone === 'teal'
            ? 'var(--teal-soft)'
            : lvl.tone === 'accent'
            ? 'var(--accent-soft)'
            : lvl.tone === 'warn'
            ? 'var(--warn-soft)'
            : 'var(--danger-soft)';
        const stroke =
          lvl.tone === 'ok'
            ? 'var(--ok)'
            : lvl.tone === 'teal'
            ? 'var(--teal)'
            : lvl.tone === 'accent'
            ? 'var(--accent)'
            : lvl.tone === 'warn'
            ? 'var(--warn)'
            : 'var(--danger)';
        return (
          <g key={lvl.name} transform={`translate(26, ${y})`}>
            <rect x="0" y="0" width="808" height="39" rx="6" fill={fill} stroke={stroke} strokeWidth="1.4" />
            <text x="12" y="16" fontSize="11" fontWeight="700" fontFamily="var(--font-mono)" fill={stroke}>
              {lvl.name}
            </text>
            <text x="794" y="16" textAnchor="end" fontSize="9.6" fontWeight="650" fill="var(--text-muted)">
              [{lvl.cat}]
            </text>
            <text x="12" y="32" fontSize="10" fill="var(--text-secondary)">
              {lvl.desc}
            </text>
          </g>
        );
      })}
    </svg>
  );
}

export const correctnessAndConsensusHierarchyTopic: Topic = {
  id: 'correctness-and-consensus-hierarchy',
  number: '1.2',
  title: 'Correctness Axioms, Consensus Hierarchy & Progress',
  summary:
    'Formalize Sequential Consistency vs. Linearizability (and why Locality makes Linearizability composable), prove Herlihy’s Consensus Hierarchy (CN = 1, 2, ∞) and Universal Construction, and map Progress Guarantees to real production tooling.',
  status: 'ready',
  sections: [
    {
      id: 'sequential-consistency-vs-linearizability',
      number: '1.2.1',
      title: 'Sequential Consistency vs. Linearizability',
      depth: 'mechanism',
      summary:
        'Model concurrent operations as interval histories, distinguish Sequential Consistency from Linearizability on stale-read traces, prove Locality/Compositionality, and check traces interactively.',
      prerequisites: [
        'Topic 1.1 (Interleaved RMW races, Critical Section safety/liveness, atomic RMWs)',
      ],
      terms: [
        'Concurrent History',
        'Real-Time Precedence',
        'Sequential Consistency (SC)',
        'Linearizability',
        'Linearization Point',
        'Locality (Compositionality)',
      ],
      slides: [
        {
          id: 'what-is-concurrent-history',
          title: 'Concurrent Histories: Invocations, Responses & Real-Time Precedence',
          subtitle: 'Every method call spans a time interval [inv, res] rather than an instant point',
          tag: 'Mechanism · Formal Model',
          fragments: 2,
          takeaway:
            'A concurrent execution is a history H of invocation/response events; op1 precedes op2 in real time (op1 ≺_H op2) iff op1 responds before op2 is invoked.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
              <HistoryTimelineSvg />
              <div className="lab-grid-2">
                <Fragment index={1} focusMode="highlight" style={{ minWidth: 0 }}>
                  <div className="panel-box" style={{ minWidth: 0 }}>
                    <div className="panel-box-title">1. History H &amp; Program Order</div>
                    <p style={{ margin: 0, fontSize: '0.82rem', color: 'var(--text-secondary)' }}>
                      We model an asynchronous shared-memory system as a <strong>History H</strong>: a finite sequence of{' '}
                      <em>invocation</em> events (<code>inv(T, op)</code>) and <em>response</em> events (
                      <code>res(T, val)</code>). Within any single thread <code>T</code>, calls happen sequentially in{' '}
                      <strong>Program Order</strong>.
                    </p>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight" style={{ minWidth: 0 }}>
                  <div className="panel-box" style={{ minWidth: 0 }}>
                    <div className="panel-box-title">2. Real-Time Partial Order (≺_H)</div>
                    <p style={{ margin: 0, fontSize: '0.82rem', color: 'var(--text-secondary)' }}>
                      Operation <MathFormula tex="op_1" /> strictly precedes <MathFormula tex="op_2" /> in real time (
                      <MathFormula tex="op_1 \prec_H op_2" />) iff{' '}
                      <MathFormula tex="\text{res}(op_1) &lt; \text{inv}(op_2)" />. Overlapping intervals (like{' '}
                      <code>op1</code> and <code>op2</code> above) are <strong>concurrent</strong> and unordered by{' '}
                      <MathFormula tex="\prec_H" />.
                    </p>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                Why do concurrent objects need a formal correctness criterion? If two threads never overlapped,
                correctness would just mean matching the sequential specification (e.g., a FIFO queue dequeues in
                enqueue order). Once operations overlap across threads, return values depend on how intervals align.
              </p>
              <p>
                Note what happens to <strong>pending invocations</strong> (operations that started before the trace
                ended and have no response yet, e.g., because a thread crashed): a rigorous history checker either drops
                uncompleted calls (assuming they never took effect) or completes them with a synthetic response (if their
                effect already became visible to other threads).
              </p>
              <Callout kind="invariant" title="Key Distinction: Linearizability vs. Database Serializability">
                Do not conflate <strong>Linearizability</strong> (single-object, real-time order of concurrent method
                calls) with database <strong>Serializability</strong> (multi-object transaction isolation without
                requiring real-time order across non-overlapping transactions). Strict Serializability combines both!
              </Callout>
            </>
          ),
          terms: ['Concurrent History', 'Real-Time Precedence'],
        },
        {
          id: 'sc-vs-linearizability-comparison',
          title: 'Sequential Consistency (1979) vs. Linearizability (1990)',
          subtitle: 'Does a thread starting AFTER a write finished have to observe that write?',
          tag: 'Mechanism · Core Axiom',
          fragments: 2,
          takeaway:
            'Sequential Consistency preserves per-thread program order only; Linearizability ALSO preserves real-time precedence—every op takes effect atomically at a Linearization Point inside [inv, res].',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.8rem' }}>
              <SequenceDiagram
                title="Stale-Read Trace on Register R (Initial R = 0): SC Accepts, Linearizability Rejects!"
                actors={[
                  { id: 't1', label: 'Thread T1', sublabel: 'writer' },
                  { id: 'reg', label: 'Register R', sublabel: 'init = 0' },
                  { id: 't2', label: 'Thread T2', sublabel: 'starts AFTER T1 returns' },
                ]}
                steps={[
                  {
                    from: 't1',
                    to: 'reg',
                    label: 'inv W(R, 1) [t=1]',
                    detail: 'T1 invokes Write(R, 1) at wall-clock t=1.',
                  },
                  {
                    from: 'reg',
                    to: 't1',
                    label: 'res OK [t=2]',
                    kind: 'return',
                    cost: 'W(1) finished!',
                    detail: 'T1 receives confirmation at t=2. In real time, W(R, 1) is now completely finished.',
                  },
                  {
                    from: 't2',
                    to: 'reg',
                    label: 'inv R(R) [t=5]',
                    detail: 'Three time units later (t=5 > 2), T2 calls Read(R). Note res(W) < inv(R).',
                  },
                  {
                    from: 'reg',
                    to: 't2',
                    label: 'res 0 [t=6] — STALE!',
                    kind: 'fault',
                    cost: 'SC ✓ · Lin ✗',
                    detail:
                      'T2 reads stale 0! SC allows placing T2:R(R)→0 before T1:W(R,1) because T1 and T2 are different threads. Linearizability REJECTS this because W(1) finished before R() even started!',
                  },
                ]}
              />
              <div className="lab-grid-2">
                <Fragment index={1} focusMode="highlight" style={{ minWidth: 0 }}>
                  <div className="panel-box" style={{ minWidth: 0 }}>
                    <div className="panel-box-title">1. Sequential Consistency (Lamport 1979)</div>
                    <p style={{ margin: 0, fontSize: '0.82rem', color: 'var(--text-secondary)' }}>
                      History <MathFormula tex="H" /> is SC iff there exists a valid sequential execution{' '}
                      <MathFormula tex="S" /> preserving <strong>per-thread program order</strong>. Global wall-clock
                      order across distinct threads is ignored!
                    </p>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight" style={{ minWidth: 0 }}>
                  <div className="panel-box" style={{ borderColor: 'var(--ok-border)', minWidth: 0 }}>
                    <div className="panel-box-title" style={{ color: 'var(--ok)' }}>
                      2. Linearizability (Herlihy &amp; Wing 1990)
                    </div>
                    <p style={{ margin: 0, fontSize: '0.82rem', color: 'var(--text-secondary)' }}>
                      History <MathFormula tex="H" /> is Linearizable iff <MathFormula tex="S" /> preserves program order{' '}
                      <strong>AND</strong> real-time order (<MathFormula tex="\prec_H \subseteq \prec_S" />). Every op
                      collapses to a single <strong>Linearization Point</strong> inside <MathFormula tex="[inv, res]" />.
                    </p>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                Every linearizable history is automatically Sequentially Consistent (<code>Lin ⊂ SC</code>), because
                preserving real-time order between non-overlapping operations on the same thread automatically preserves
                per-thread program order. The reverse is false, as the stale-read trace proves: if <code>T1</code> writes{' '}
                <code>R = 1</code>, returns, phones <code>T2</code> out-of-band, and <code>T2</code> then calls{' '}
                <code>R.read()</code> and sees <code>0</code>, SC shrugs ("I can pretend <code>T2</code> ran before{' '}
                <code>T1</code>"), while Linearizability flags a bug!
              </p>
              <Callout kind="invariant" title="How Engineers Prove Algorithms Linearizable">
                To prove a concurrent algorithm linearizable, identify one exact instruction inside each operation’s
                execution (its <strong>Linearization Point</strong>, e.g., the winning atomic <code>CAS</code> or{' '}
                <code>LD</code>) and prove the sequential specification invariant holds across every linearization point.
              </Callout>
            </>
          ),
          terms: ['Sequential Consistency (SC)', 'Linearizability', 'Linearization Point'],
          references: [
            {
              label: 'How to Make a Multiprocessor Computer That Correctly Executes Multiprocess Programs',
              authors: 'Lamport, L.',
              venue: 'IEEE Transactions on Computers, C-28(9), pp. 690–691',
              year: 1979,
            },
            {
              label: 'Linearizability: A Correctness Condition for Concurrent Objects',
              authors: 'Herlihy, M. P. & Wing, J. M.',
              venue: 'ACM TOPLAS, 12(3), pp. 463–492',
              year: 1990,
            },
          ],
        },
        {
          id: 'locality-compositionality-theorem',
          title: 'Why Linearizability Wins: The Locality (Compositionality) Theorem',
          subtitle: 'Two Sequentially Consistent objects can combine into a broken system; Linearizable objects always compose',
          tag: 'Mechanism · Compositionality',
          fragments: 2,
          takeaway:
            'Linearizability is local (compositional): a system of concurrent objects is linearizable iff every individual object is linearizable—a property Sequential Consistency lacks.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
              <LocalityCompositionSvg />
              <div className="lab-grid-2">
                <Fragment index={1} focusMode="highlight" style={{ minWidth: 0 }}>
                  <div className="panel-box" style={{ borderColor: 'var(--danger-border)', minWidth: 0 }}>
                    <div className="panel-box-title" style={{ color: 'var(--danger)' }}>
                      1. Why SC Fails Modularity
                    </div>
                    <p style={{ margin: 0, fontSize: '0.82rem', color: 'var(--text-secondary)' }}>
                      When <code>H|X</code> and <code>H|Y</code> are checked separately under SC, each can choose a
                      contradictory reordering across <code>T1</code> and <code>T2</code>. Composing two SC-verified
                      libraries can silently break global correctness!
                    </p>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight" style={{ minWidth: 0 }}>
                  <div className="panel-box" style={{ borderColor: 'var(--ok-border)', minWidth: 0 }}>
                    <div className="panel-box-title" style={{ color: 'var(--ok)' }}>
                      2. Why Linearizability Composes For Free
                    </div>
                    <p style={{ margin: 0, fontSize: '0.82rem', color: 'var(--text-secondary)' }}>
                      Because every linearizable object assigns linearization points <MathFormula tex="t^* \in [inv, res]" />{' '}
                      on a shared real-time axis, interleaving all points across objects automatically obeys real-time
                      precedence and every thread’s program order.
                    </p>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                <strong>Locality</strong> (Herlihy &amp; Wing, 1990) is the engineering reason Linearizability became the
                gold standard for concurrent data structures (<code>ConcurrentHashMap</code>, lock-free queues, distributed
                key-value stores like Spanner/etcd):
              </p>
              <p>
                Let <MathFormula tex="H|x" /> denote the subhistory containing only operations on object{' '}
                <MathFormula tex="x" />. A property <MathFormula tex="P" /> is <em>local</em> if{' '}
                <MathFormula tex="H \in P \iff \forall x,\, H|x \in P" />. Sequential Consistency is{' '}
                <strong>not local</strong>, so an engineer cannot build a larger system from SC components without
                re-verifying the whole system together. Linearizability <strong>is local</strong>, enabling modular
                verification!
              </p>
            </>
          ),
          terms: ['Locality (Compositionality)'],
        },
        {
          id: 'linearizability-history-lab',
          title: 'Interactive Lab: Checking Linearizability & Finding Linearization Points',
          subtitle: 'Predict first at Step 0, then inspect real-time edges, place linearization points, and verify witnesses',
          tag: 'Interactive Lab · History Checker',
          takeaway:
            'Overlapping intervals allow reordering into a valid linearization; non-overlapping real-time edges forbid returning stale values.',
          visual: <LinearizabilityHistoryLab />,
          notes: (
            <>
              <p>
                Step through all four scenarios starting at Step 0 (Predict → Precedence Edges → Linearization Check →
                Witness):
              </p>
              <ol>
                <li>
                  <strong>Overlapping Writes (Valid):</strong> Even though <code>T2: W(9)</code> starts after{' '}
                  <code>T1: W(5)</code>, their intervals overlap (<code>[1,5]</code> and <code>[2,7]</code>), so placing{' '}
                  <code>T2</code>’s linearization point at <code>t=2.5</code> before <code>T1</code> at <code>t=3.6</code>{' '}
                  explains why <code>T3</code> and <code>T4</code> read <code>5</code>.
                </li>
                <li>
                  <strong>Stale Read (SC Only):</strong> <code>T1: W(7)</code> completes at <code>t=4</code> before{' '}
                  <code>T2: R()→0</code> begins at <code>t=6</code>. SC accepts it; Linearizability rejects it.
                </li>
                <li>
                  <strong>FIFO Inversion (Invalid):</strong> Single-thread program order on <code>T1</code> and{' '}
                  <code>T2</code> forces an irreconcilable contradiction—rejected by both SC and Linearizability.
                </li>
                <li>
                  <strong>Non-Local SC (2 Objects):</strong> Use the <code>H|X</code> and <code>H|Y</code> projection
                  buttons to verify each single-object subhistory passes SC individually while failing when composed!
                </li>
              </ol>
            </>
          ),
          terms: ['Linearizability', 'Linearization Point', 'Locality (Compositionality)'],
        },
        {
          id: 'check-sc-vs-linearizability',
          title: 'Diagnostic Check: Sequential Consistency vs. Linearizability',
          subtitle: 'Predict → Observe → Explain',
          tag: 'Retrieval Check · Section 1.2.1',
          takeaway:
            'Linearizability strictly strengthens SC with real-time precedence, making it local (compositional) across independent objects.',
          visual: (
            <CheckQuestion
              scenario="Thread T1 completes W(R, 42) at t=5 ms. At t=8 ms, Thread T2 begins R(R) and observes 0 (initial value). Meanwhile T3 later reads 42 at t=12 ms."
              prompt="How do Sequential Consistency (SC) and Linearizability classify this history—and why does Linearizability matter for modular libraries?"
              options={[
                {
                  id: 'a',
                  label: 'SC accepts it by reordering T2 first; Linearizability rejects it',
                  detail: 'Linearizability preserves real-time precedence and is compositional.',
                },
                {
                  id: 'b',
                  label: 'Linearizability accepts it via overlap; SC rejects the stale read',
                  detail: 'Sequential Consistency requires real-time ordering across threads.',
                },
                {
                  id: 'c',
                  label: 'Both SC and Linearizability accept it because T2 and T3 disagree',
                  detail: 'Each thread saw a value that existed at some point in the system.',
                },
                {
                  id: 'd',
                  label: 'Both SC and Linearizability reject it due to per-thread ordering',
                  detail: 'Every single-operation thread creates a strict local program cycle.',
                },
              ]}
              correctId="a"
              explanation="Because T1, T2, and T3 are distinct threads with one operation each, SC can legally reorder them into [T2: R(R)→0, T1: W(R,42), T3: R(R)→42]. However, res(T1) = 5 ms < inv(T2) = 8 ms in real time, so Linearizability forbids putting T2 before T1—and because Linearizability respects real-time intervals, verified objects compose without re-checking."
            />
          ),
          notes: (
            <>
              <p>
                <strong>Walkthrough of the Timeline:</strong> Draw the three intervals on a clock line: <code>T1</code>’s{' '}
                <code>W(R, 42)</code> ends at <code>t=5 ms</code>, strictly before <code>T2</code>’s <code>R(R)</code>{' '}
                begins at <code>t=8 ms</code>. Under <strong>Sequential Consistency</strong>, only per-thread program
                order matters; since <code>T1</code>, <code>T2</code>, and <code>T3</code> are separate threads, SC can
                place <code>T2</code> first (<code>0</code>), then <code>T1</code> (<code>42</code>), then{' '}
                <code>T3</code> (<code>42</code>).
              </p>
              <p>
                Under <strong>Linearizability</strong>, however, <code>T1 ≺_H T2</code> in real time forbids ordering{' '}
                <code>T2</code> before <code>T1</code>—so returning <code>0</code> is illegal. Notice why Option B is
                backwards: SC ignores cross-thread real-time order, whereas Linearizability enforces it (which is also
                why Linearizability satisfies the Locality Theorem and composes across objects).
              </p>
            </>
          ),
        },
      ],
    },
    {
      id: 'herlihy-consensus-hierarchy-internals',
      number: '1.2.2',
      title: 'Herlihy’s Consensus Hierarchy & The Universal Construction',
      depth: 'internals',
      summary:
        'Measure synchronization power via Consensus Numbers, prove why Read/Write registers sit at CN = 1 and TAS/FAA/Queues at CN = 2, and see how CAS (CN = ∞) powers Herlihy’s Universal Construction.',
      prerequisites: [
        'Section 1.1.2 (TAS, FAA, CAS, LL/SC)',
        'Section 1.2.1 (Linearizability)',
      ],
      terms: [
        'Consensus Problem',
        'Consensus Number',
        "Herlihy's Consensus Hierarchy",
        'Bivalent State',
        'Universal Construction',
      ],
      slides: [
        {
          id: 'consensus-problem-formal',
          title: 'The Consensus Problem: Measuring Synchronization Power',
          subtitle: 'Why can’t every shared object implement every other wait-free object?',
          tag: 'Internals · Consensus Model',
          fragments: 3,
          takeaway:
            'The Consensus Number CN(O) of an object type O is the maximum number of asynchronous crash-prone threads that can solve wait-free consensus using O and atomic R/W registers.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
              <ConsensusObjectSvg />
              <div className="lab-grid-3">
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box">
                    <div className="panel-box-title">1. Agreement &amp; Validity</div>
                    <p style={{ margin: 0, fontSize: '0.82rem', color: 'var(--text-secondary)' }}>
                      Every thread proposes an input <MathFormula tex="v_i" />. <strong>Agreement:</strong> all
                      deciding threads output the exact same value. <strong>Validity:</strong> the decided value was
                      proposed by some thread.
                    </p>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box">
                    <div className="panel-box-title">2. Wait-Free Termination</div>
                    <p style={{ margin: 0, fontSize: '0.82rem', color: 'var(--text-secondary)' }}>
                      Every non-faulty thread decides in a <strong>bounded number of its own steps</strong>, even if all
                      other <MathFormula tex="N - 1" /> threads crash or stall arbitrarily mid-execution. (Forbids locks!)
                    </p>
                  </div>
                </Fragment>
                <Fragment index={3} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--purple-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--purple)' }}>
                      3. Consensus Number CN(O)
                    </div>
                    <p style={{ margin: 0, fontSize: '0.82rem', color: 'var(--text-secondary)' }}>
                      Maximum <MathFormula tex="N" /> for which instances of <MathFormula tex="O" /> plus atomic R/W
                      registers solve wait-free <MathFormula tex="N" />-thread consensus. If{' '}
                      <MathFormula tex="CN(A) &lt; CN(B)" />, <MathFormula tex="A" /> can <strong>never</strong>{' '}
                      implement <MathFormula tex="B" /> wait-free for <MathFormula tex="CN(B)" /> threads!
                    </p>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                Before Maurice Herlihy’s landmark 1991 TOPLAS paper (<em>Wait-Free Synchronization</em>), engineers tried
                ad-hoc tricks to build wait-free queues or stacks out of Read/Write variables or <code>Fetch-and-Add</code>
                —and kept getting stuck on subtle race conditions.
              </p>
              <p>
                Herlihy turned synchronization design into an exact classification theorem: test how many asynchronous
                threads can agree on one value in a <strong>wait-free</strong> manner (where no thread ever waits on a
                slow or crashed peer). Notice why blocking locks have <strong>no</strong> wait-free power here: if the
                thread holding a mutex crashes or gets preempted, every other thread blocks forever.
              </p>
            </>
          ),
          terms: ['Consensus Problem', 'Consensus Number'],
          references: [
            {
              label: 'Wait-Free Synchronization',
              authors: 'Herlihy, M.',
              venue: 'ACM TOPLAS, 13(1), pp. 124–149',
              year: 1991,
            },
          ],
        },
        {
          id: 'why-rw-registers-fail-flp',
          title: 'Why Atomic Read/Write Registers Have Consensus Number 1',
          subtitle: 'The bivalent-to-critical-state impossibility proof (Loui & Abu-Amara / Herlihy)',
          tag: 'Internals · Impossibility Proof',
          takeaway:
            'In any 2-thread Read/Write consensus protocol, a critical state where T0 forces 0 and T1 forces 1 hits a contradiction: R/W steps either commute or overwrite blindly.',
          visual: (
            <Derivation
              title="Proof Sketch: Atomic Read/Write Registers Cannot Solve 2-Thread Wait-Free Consensus (CN = 1)"
              revealAllByDefault={false}
              steps={[
                {
                  label: 'Step 1 — Existence of an Initial Bivalent State',
                  tex: 'T_0 \\text{ proposes } 0, \\; T_1 \\text{ proposes } 1 \\implies \\text{initial state } s_0 \\text{ is bivalent}',
                  note: 'If T0 runs solo (T1 crashed), Validity forces output 0. If T1 runs solo, output must be 1. Thus s₀ can reach both decisions.',
                },
                {
                  label: 'Step 2 — Reaching a Critical (Deciding) State s',
                  tex: '\\text{Wait-freedom} \\implies \\exists \\text{ bivalent state } s:\\; s \\xrightarrow{T_0} 0\\text{-valent},\\; s \\xrightarrow{T_1} 1\\text{-valent}',
                  note: 'Cannot postpone forever without violating bounded steps. At critical state s, the very next step of T0 vs. T1 locks the final decision.',
                },
                {
                  label: 'Step 3 — Case Analysis on T0 and T1 Next R/W Steps',
                  tex: '\\text{(a) } r_0 \\neq r_1 \\;\\text{(commute)} \\quad \\text{(b) one reads } r \\;\\text{(unseen)} \\quad \\text{(c) both write } r \\;\\text{(overwrite)}',
                  note: '(a) Different registers commute → same state! (b) If T0 reads, T1 running solo cannot tell if T0 read → contradiction! (c) If both write r, T1 solo overwrites T0 → T0 followed by T1 is indistinguishable to T1 from T1 solo!',
                },
              ]}
            />
          ),
          notes: (
            <>
              <p>
                This proof is the shared-memory cousin of the famous <strong>FLP Impossibility Theorem</strong> (Fischer,
                Lynch, and Paterson, JACM 1985), which proved deterministic consensus is impossible in an asynchronous
                message-passing network with even 1 unannounced process crash. Loui and Abu-Amara (1987) proved the
                shared-memory Read/Write equivalent, and Herlihy (1991) unified it into the Consensus Hierarchy.
              </p>
              <p>
                Look closely at Case (c): suppose from critical state <code>s</code>, <code>T0</code>’s next step is{' '}
                <code>write(r, x)</code> (making the world 0-valent) and <code>T1</code>’s next step is{' '}
                <code>write(r, y)</code> (making the world 1-valent). If we run <code>T0</code>’s write and{' '}
                <em>immediately</em> run <code>T1</code>’s write on the same register <code>r</code>, <code>T1</code>{' '}
                overwrites <code>x</code> with <code>y</code> without ever reading <code>x</code>! Now pause{' '}
                <code>T0</code> and let <code>T1</code> run to termination: memory looks identical to <code>T1</code>{' '}
                running from <code>s</code> alone, so <code>T1</code> must decide <code>1</code>—contradicting that{' '}
                <code>T0</code>’s step forced <code>0</code>!
              </p>
              <Callout kind="research" title="Foundational Lineage">
                Fischer, Lynch, &amp; Paterson (JACM 1985) established FLP for async messages; Loui &amp; Abu-Amara
                (1987) proved R/W registers fail 1-crash consensus; Herlihy (TOPLAS 1991) turned this critical-state
                method into the general Consensus Hierarchy.
              </Callout>
            </>
          ),
          terms: ['Bivalent State', "Herlihy's Consensus Hierarchy"],
          references: [
            {
              label: 'Impossibility of Distributed Consensus with One Faulty Process',
              authors: 'Fischer, M. J., Lynch, N. A., & Paterson, R. S.',
              venue: 'Journal of the ACM (JACM), 32(2), pp. 374–382',
              year: 1985,
            },
            {
              label: 'Memory Requirements for Agreement Among Unreliable Asynchronous Processes',
              authors: 'Loui, M. C. & Abu-Amara, H. H.',
              venue: 'Advances in Computing Research, 4, pp. 163–183',
              year: 1987,
            },
          ],
        },
        {
          id: 'tas-faa-queue-consensus-2',
          title: 'Consensus Number 2: Why TAS, FAA & Queues Solve 2 Threads—and Fail 3',
          subtitle: 'Atomic winner selection breaks the critical-state symmetry for 2 threads, but leaves thread 3 blind',
          tag: 'Internals · CN = 2 Boundary',
          takeaway:
            'A FIFO Queue (or TAS / FAA) solves 2-thread wait-free consensus by declaring one winner, yet fails 3 threads because an observing 3rd thread cannot tell which of T0 or T1 won.',
          visual: (
            <CodeWalkthrough
              title="2-Thread Wait-Free Consensus Using a FIFO Queue (Works for N=2, Fails N=3)"
              filename="queue_consensus.c"
              language="c"
              code={`// Shared: proposal array + Queue pre-initialized with [WIN, LOSE]
Value propose[2];
Queue Q = { WIN, LOSE };   // Only 2 threads!

Value decide(int tid, Value my_val) {
    propose[tid] = my_val;           // 1. Publish proposal BEFORE touching Q
    int token = dequeue(&Q);         // 2. Atomic RMW race: 1st gets WIN, 2nd gets LOSE
    if (token == WIN) {
        return propose[tid];         // 3. Winner decides its own value
    } else {
        return propose[1 - tid];     // 4. Loser reads winner's published proposal
    }
}`}
              steps={[
                {
                  title: '1. Publish Proposal Before Competing',
                  lines: [6],
                  tag: 'Ordering Invariant',
                  explanation:
                    'Thread tid MUST write propose[tid] before calling dequeue(&Q). That guarantees if tid gets WIN and immediately stalls, the loser (1 − tid) can still read propose[tid] safely.',
                },
                {
                  title: '2. Atomic dequeue(&Q) Resolves Symmetry',
                  lines: [7],
                  tag: 'Linearization Point',
                  explanation:
                    'Unlike two overwriting writes, dequeue() returns distinct tokens (WIN vs. LOSE) atomically: T0 and T1 never confuse who ran first!',
                },
                {
                  title: '3. Both Threads Decide Consistently (Wait-Free)',
                  lines: [8, 9, 10, 11, 12],
                  tag: '2-Thread Proof',
                  explanation:
                    'Both threads finish in ≤ 3 local steps with zero loops. Even if the winner crashes after step 2, the loser reads propose[winner] and decides the same value. Thus CN(Queue) ≥ 2 (same via TAS or FAA).',
                },
                {
                  title: '4. Why 3 Threads Fail (Indistinguishability)',
                  lines: [2, 3, 7],
                  tag: 'CN = 2 Ceiling',
                  explanation:
                    'With 3 threads (T0, T1, T2) at a critical state where T0→0 and T1→1: if T0 and T1 both dequeue() and pause before publishing, T2 sees an empty queue whether T0 ran before T1 OR T1 ran before T0—and cannot tell who won! Same for FAA (counter=2 in both orders) and TAS (locked=1 in both orders).',
                },
              ]}
            />
          ),
          notes: (
            <>
              <p>
                Notice why <code>TAS</code>, <code>Swap</code>, <code>Fetch-and-Add (FAA)</code>, and a standard{' '}
                <code>FIFO Queue</code> (with only <code>enq</code> and <code>deq</code>) all sit at exact{' '}
                <strong>Consensus Number 2</strong>:
              </p>
              <ul>
                <li>
                  <strong>Why they solve 2 threads:</strong> In a 2-thread race, there is no third bystander. Whichever
                  thread wins <code>TAS(&amp;flag) == 0</code>, <code>FAA(&amp;c, 1) == 0</code>, or{' '}
                  <code>deq() == WIN</code> knows it won, and the other thread knows it lost and reads the winner’s slot.
                </li>
                <li>
                  <strong>Why they fail 3 threads:</strong> In Herlihy’s critical-state proof for <code>N = 3</code>,{' '}
                  <code>T0</code> and <code>T1</code> perform commuting or symmetric <code>deq()</code> /{' '}
                  <code>FAA</code> / <code>TAS</code> operations on the object and then crash/stall (and even if both{' '}
                  <code>T0</code> and <code>T1</code> <code>enq()</code>, an execution where they dequeue both items
                  before stalling leaves <code>T2</code> facing an identical queue state!). Thus <code>T2</code> sees
                  identical shared memory (empty queue, <code>c == 2</code>, or <code>flag == 1</code>) regardless of
                  whether <code>T0</code> or <code>T1</code> went first—forcing a contradiction!
                </li>
              </ul>
              <Callout kind="invariant" title="Adding peek() Jumped Queue From CN = 2 to CN = ∞">
                Remarkably, adding a single read-only <code>peek()</code> method (returning the head without removing
                it) raises a FIFO Queue from <code>CN = 2</code> to <code>CN = ∞</code>: <code>N</code> threads simply{' '}
                <code>enq(my_val)</code> and everyone calls <code>peek()</code> to learn the exact head element!
              </Callout>
            </>
          ),
          terms: ["Herlihy's Consensus Hierarchy"],
        },
        {
          id: 'cas-universal-construction',
          title: 'Consensus Number ∞: CAS, LL/SC & Herlihy’s Universal Construction',
          subtitle: 'Why Compare-and-Swap can implement ANY concurrent data structure wait-free for N threads',
          tag: 'Internals · Universality',
          fragments: 2,
          takeaway:
            'CAS and LL/SC have Consensus Number ∞ because every caller can verify the exact winner; Herlihy’s Universal Construction turns any sequential object into a wait-free concurrent one.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
              <ConsensusHierarchySvg />
              <div className="lab-grid-2">
                <Fragment index={1} focusMode="highlight" style={{ minWidth: 0 }}>
                  <div className="panel-box" style={{ minWidth: 0 }}>
                    <div className="panel-box-title">1. Why CAS Gives CN = ∞</div>
                    <p style={{ margin: 0, fontSize: '0.82rem', color: 'var(--text-secondary)' }}>
                      Initialize <code>decision = ⊥</code>. Every thread <MathFormula tex="T_i" /> executes{' '}
                      <code>CAS(&amp;decision, ⊥, vᵢ)</code> and then returns <code>decision</code>. Exactly one
                      thread’s <code>CAS</code> swaps <code>⊥ → v*</code>; all other <code>N − 1</code> threads fail
                      and read <code>v*</code> directly from <code>decision</code>!
                    </p>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight" style={{ minWidth: 0 }}>
                  <div className="panel-box" style={{ borderColor: 'var(--ok-border)', minWidth: 0 }}>
                    <div className="panel-box-title" style={{ color: 'var(--ok)' }}>
                      2. Herlihy’s Universal Construction
                    </div>
                    <p style={{ margin: 0, fontSize: '0.82rem', color: 'var(--text-secondary)' }}>
                      Any deterministic sequential type (Tree, HashMap, Heap) becomes <strong>wait-free</strong> for{' '}
                      <code>N</code> threads: represent state as an immutable linked log of committed operations, put
                      each thread’s request in <code>announce[0..N-1]</code>, and help peers advance the head via{' '}
                      <code>CAS</code> consensus!
                    </p>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                <strong>Herlihy’s Universal Theorem (1991):</strong> Any object type with Consensus Number{' '}
                <MathFormula tex="\infty" /> (such as <code>CAS</code> or <code>LL/SC</code>) is <em>universal</em>:
                together with atomic Read/Write registers, it provides a wait-free, linearizable implementation of{' '}
                <strong>any</strong> deterministic sequential object for any number of threads <MathFormula tex="N" />.
              </p>
              <p>
                How does the Universal Construction stay <strong>wait-free</strong> (bounded steps even for an unlucky
                thread)?
              </p>
              <ol>
                <li>
                  Thread <MathFormula tex="T_i" /> writes its operation into <code>announce[i]</code>.
                </li>
                <li>
                  Every thread advancing the shared log checks <code>announce[(seq + 1) % N]</code> and tries to{' '}
                  <strong>help</strong> commit that peer’s pending node using a consensus object (built from{' '}
                  <code>CAS</code>) on the next-node pointer.
                </li>
                <li>
                  Because threads cooperate round-robin, <MathFormula tex="T_i" />’s operation is guaranteed to be
                  committed within at most <MathFormula tex="N" /> log steps—even if <MathFormula tex="T_i" /> itself
                  loses every <code>CAS</code> race!
                </li>
              </ol>
              <Callout kind="invariant" title="Principle vs. Production Engineering">
                Herlihy’s Universal Construction proves <em>theoretical universality</em>, not peak cache efficiency:
                replaying or copying state across an <code>O(N)</code> announce-helping log incurs heavy memory traffic.
                Real systems use custom lock-free data structures (Chapter 5) or Flat Combining (Chapter 3) for fast
                common-case paths.
              </Callout>
            </>
          ),
          terms: ['Universal Construction', "Herlihy's Consensus Hierarchy"],
        },
      ],
    },
    {
      id: 'progress-guarantees-and-sota-frontier',
      number: '1.2.3',
      title: 'Progress Guarantees, Production Tooling & SOTA Frontier',
      depth: 'sota',
      summary:
        'Classify Blocking vs. Non-Blocking progress guarantees, bridge Chapter 1 theory to live CLI profilers (perf c2c, perf lock contention, TSan, loom), analyze container/runtime cliffs, and preview 2024–2026 silicon & verification SOTA.',
      prerequisites: [
        'Section 1.2.1 (Linearizability)',
        'Section 1.2.2 (Consensus Hierarchy & Universal Construction)',
      ],
      terms: [
        'Wait-Free',
        'Lock-Free',
        'Obstruction-Free',
        'Data Race vs. Race Condition',
        'ThreadSanitizer (TSan)',
      ],
      slides: [
        {
          id: 'progress-guarantees-ladder',
          title: 'The Progress Spectrum: Blocking vs. Non-Blocking Guarantees',
          subtitle: 'Separating correctness (Linearizability = Safety) from forward motion (Progress = Liveness)',
          tag: 'SOTA · Progress Lattice',
          fragments: 2,
          takeaway:
            'Wait-Free guarantees per-thread bounded steps; Lock-Free guarantees system-wide progress; Obstruction-Free guarantees solo progress—none of them imply faster raw throughput than a good lock!',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
              <ProgressHierarchySvg />
              <div className="lab-grid-2">
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box">
                    <div className="panel-box-title">1. Why Non-Blocking Matters in Real OSes</div>
                    <p style={{ margin: 0, fontSize: '0.82rem', color: 'var(--text-secondary)' }}>
                      If an OS scheduler preempts a thread inside a <strong>blocking</strong> mutex (or it hits a page
                      fault or stop-the-world pause), every waiting thread stalls. In a <strong>lock-free</strong>{' '}
                      structure, stalled threads never block peers from completing operations.
                    </p>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--warn-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--warn)' }}>
                      2. Subtle Trap: Lock-Free ≠ Faster Throughput
                    </div>
                    <p style={{ margin: 0, fontSize: '0.82rem', color: 'var(--text-secondary)' }}>
                      Lock-free guarantees <em>progress under stalls</em>, not peak speed: under 64-core contention,
                      failing <code>CAS</code> retry loops burn cache-coherence bandwidth (ping-ponging cache lines),
                      often losing to well-engineered queue locks (Ch 3)!
                    </p>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                Notice that <strong>Linearizability</strong> (Safety) and <strong>Progress</strong> (Liveness) are
                orthogonal axes:
              </p>
              <ul>
                <li>
                  A mutex-protected queue is <strong>Linearizable + Starvation-Free</strong> (blocking).
                </li>
                <li>
                  A Michael–Scott queue (Ch 5) is <strong>Linearizable + Lock-Free</strong> (one thread always finishes,
                  though one unlucky thread can lose <code>CAS</code> repeatedly).
                </li>
                <li>
                  An SPSC ring buffer or counter with hardware <code>FAA</code> is{' '}
                  <strong>Linearizable + Wait-Free</strong> (bounded steps, zero retry loops!).
                </li>
              </ul>
              <Callout kind="invariant" title="Data Race (UB) vs. Race Condition (Logic Bug)">
                A <strong>Data Race</strong> is two unsynchronized accesses to the same location where at least one is a
                non-atomic write (Undefined Behavior in C++/Rust, Ch 2). A <strong>Race Condition</strong> is a logic
                ordering bug (e.g., checking balance then withdrawing using two separate atomic locks)—a program can be
                100% Data-Race-Free yet still fail Linearizability!
              </Callout>
            </>
          ),
          terms: ['Wait-Free', 'Lock-Free', 'Obstruction-Free', 'Data Race vs. Race Condition'],
        },
        {
          id: 'practitioner-field-guide-diagnostics',
          title: 'Production Diagnostics & Tuning Cliffs: Observing Theory Live',
          subtitle: 'Mapping Chapter 1 concepts to Linux perf, ThreadSanitizer, runtime tracers, and real fleet outages',
          tag: 'SOTA · Production Bridge',
          fragments: 2,
          takeaway:
            'Prove atomicity with objdump, catch races with -fsanitize=thread and loom, pinpoint CAS/lock bouncing via perf c2c / perf lock contention, and watch cgroup throttling cliffs.',
          visual: (
            <div className="lab-grid-2">
              <Fragment index={1} focusMode="highlight" style={{ minWidth: 0 }}>
                <div className="panel-box" style={{ minWidth: 0 }}>
                  <div className="panel-box-title">1. Live CLI &amp; Verification Diagnostics</div>
                  <pre style={{ margin: '0 0 0.55rem', padding: '0.55rem', background: 'var(--bg-code)', borderRadius: 6, fontSize: '0.74rem', overflowX: 'auto' }}>
                    <code>{`# Cache-line bouncing (HITM) on contended CAS/locks:
perf c2c record -F 60000 -- ./svc && perf c2c report

# Kernel lock wait attribution (spinlock, rwsem, futex_hb):
perf lock contention -ab -F contended,wait_total,wait_max -- sleep 10
# Userspace pthread_mutex_t: trace uprobes / sys_enter_futex via bpftrace

# Dynamic race check & exhaustive schedule model check:
clang++ -O2 -g -fsanitize=thread app.cpp
RUSTFLAGS="--cfg loom" cargo test --release

# Runtime scheduler & GPU warp bank-conflict inspectors:
GODEBUG=schedtrace=1000 ./go_svc          # Go M:N runtime
tokio-console                             # Rust async tasks
jcmd <pid> JFR.start settings=profile     # Java Flight Recorder
ncu --metrics l1tex__data_bank_conflicts_pipe_lsu_mem_shared_op_ld.sum ./gpu_app`}</code>
                  </pre>
                  <p style={{ margin: 0, fontSize: '0.79rem', color: 'var(--text-secondary)' }}>
                    Every formal bug leaves a physical trace: <code>perf c2c</code> exposes <code>CAS</code>/<code>FAA</code>{' '}
                    cache bouncing (Hit-In-Modified, HITM), while <code>-fsanitize=thread</code> (TSan) and{' '}
                    <code>loom</code> catch missing atomics and rare interleavings before deploy.
                  </p>
                </div>
              </Fragment>
              <Fragment index={2} focusMode="highlight" style={{ minWidth: 0 }}>
                <div className="panel-box" style={{ borderColor: 'var(--danger-border)', minWidth: 0 }}>
                  <div className="panel-box-title" style={{ color: 'var(--danger)' }}>
                    2. Where Model Assumptions Break in Production
                  </div>
                  <div className="kv-list" style={{ fontSize: '0.8rem', gap: '0.45rem' }}>
                    <div>
                      <strong>Preemption in CS (CFS quotas):</strong> Blocking proofs assume lock-holders keep running;
                      container CPU throttling can freeze a holder for 100 ms (Ch 3 &amp; Ch 8).
                    </div>
                    <div>
                      <strong>Aborted state machines:</strong> Dropping an async task mid-step breaks multi-step
                      linearizability unless operations are cancellation-safe (Ch 9).
                    </div>
                    <div>
                      <strong>Stalled reclamation:</strong> One paused thread in deferred-free schemes stalls memory
                      reclaim until OOM (Ch 5).
                    </div>
                    <div>
                      <strong>Shared-state race windows:</strong> Composing multi-key updates without transactional
                      opacity (Ch 4) or versioned OLC (Ch 7) breaks multi-step invariants.
                    </div>
                  </div>
                </div>
              </Fragment>
            </div>
          ),
          notes: (
            <>
              <p>
                Why connect Chapter 1 formalism to runtime tracers right away? Because theoretical model assumptions
                break in predictable operational ways:
              </p>
              <ul>
                <li>
                  <strong>Preemption inside Critical Sections (<code>GOMAXPROCS</code> / CFS quota):</strong> Classical
                  blocking-lock proofs assume threads holding locks keep running. Inside containers with strict CPU
                  quotas (e.g., Go spawning 64 OS threads inside a 2-vCPU Kubernetes pod), the Linux Completely Fair
                  Scheduler (CFS) can freeze a lock-holding thread for tens of milliseconds once the pod exhausts its
                  100 ms CFS budget—turning Deadlock-Freedom into massive tail-latency spikes.
                </li>
                <li>
                  <strong>Cancellation &amp; Reclamation Cliffs:</strong> In Rust async runtimes,{' '}
                  <code>tokio::select!</code> can drop a future mid-<code>.await</code> (Ch 9), and in Epoch-Based
                  Reclamation (EBR, Ch 5), a single stalled reader pins retired nodes in memory until OOM. Similarly, on
                  GPUs—where 32 threads execute in lockstep (a warp) accessing 32-bank on-chip SRAM—stride-32 memory
                  accesses serialize all 32 lanes onto a single bank unless padded via <code>idx + (idx &gt;&gt; 5)</code>.
                </li>
                <li>
                  <strong><code>loom</code> vs. <code>-fsanitize=thread</code> (TSan):</strong> TSan detects data races
                  only along schedules that actually happen during a test run; Rust’s <code>loom</code> (Ch 10)
                  systematically explores <em>all</em> valid thread interleavings for small unit tests.
                </li>
                <li>
                  <strong>Real Postmortem Lineage:</strong> Historic concurrency disasters such as{' '}
                  <strong>Therac-25 (1985)</strong> (concurrent UI input race + 8-bit flag overflow) and{' '}
                  <strong>Knight Capital (2012)</strong> (flag reuse + inconsistent deployment state) show how seemingly
                  "impossible" rare interleavings cause catastrophic failures when invariants aren’t formally enforced.
                </li>
              </ul>
              <Callout kind="production" title="Kernel vs. Userspace Lock Attribution">
                <code>perf lock contention -ab</code> attaches to kernel tracepoints (<code>spinlock</code>,{' '}
                <code>rwsem</code>, <code>mutex</code>, <code>futex_hb</code>) to separate blocking wait time from CPU
                execution. To attribute userspace <code>pthread_mutex_t</code> waits, pair it with{' '}
                <code>bpftrace</code> uprobes on <code>pthread_mutex_lock</code> or <code>sys_enter_futex</code>{' '}
                latency histograms; run <code>perf c2c</code> (and <code>jcmd JFR</code>—Java Flight Recorder—for JVM
                pinning) when CPU usage is 100% yet throughput drops.
              </Callout>
            </>
          ),
          terms: ['ThreadSanitizer (TSan)'],
        },
        {
          id: 'sota-correctness-and-hardware-frontier',
          title: 'State of the Art (2024–2026): Silicon Atomics, SMR & DST',
          subtitle: 'Where hardware, language runtimes, and verification stand today—and your roadmap through Chapters 2–10',
          tag: 'SOTA · Frontier & Roadmap',
          fragments: 3,
          takeaway:
            'Modern concurrency pairs ARMv8.1 LSE / x86-64 far atomics with formal weak-memory models (Ch 2), transactional memory, SMR & durable/wait-free designs (Ch 4–7), M:N runtimes (Ch 8–9), and DST (Ch 10).',
          visual: (
            <div className="lab-grid-3">
              <Fragment index={1} focusMode="highlight">
                <div className="panel-box">
                  <div className="panel-box-title">1. Silicon Atomics &amp; Weak Memory (Ch 2)</div>
                  <p style={{ margin: 0, fontSize: '0.82rem', color: 'var(--text-secondary)' }}>
                    ARMv8.1+ <strong>LSE (Large System Extensions)</strong> replaced LL/SC retry loops with
                    single-instruction <code>LDADDAL</code> / <code>CASAL</code>, and ARMv8.3 added <code>LDAPR</code>{' '}
                    to cut store-buffer stalls. Chapter 2 unlocks C++20/Rust memory orderings (<code>acquire</code>,{' '}
                    <code>release</code>, <code>seq_cst</code>) on x86-TSO vs. ARM64.
                  </p>
                </div>
              </Fragment>
              <Fragment index={2} focusMode="highlight">
                <div className="panel-box">
                  <div className="panel-box-title">2. Scalable Locks, TM &amp; Lock-Free Indexes (Ch 3–7)</div>
                  <p style={{ margin: 0, fontSize: '0.82rem', color: 'var(--text-secondary)' }}>
                    Linux uses NUMA-aware <code>qspinlock</code> + CNA locks (Ch 3), optimistic transactions obey{' '}
                    <strong>Opacity</strong> (Ch 4), wait-free/durable structures pair Elimination, <code>MCAS</code>, and{' '}
                    <code>CXL.mem</code> persistency (Ch 6), while concurrent queues and indexes rely on{' '}
                    <code>FAAArrayQueue</code>, <code>ART-OLC</code> (Ch 7), and C++26 <code>std::hazard_pointer</code>{' '}
                    / Rust <code>crossbeam-epoch</code> (Ch 5).
                  </p>
                </div>
              </Fragment>
              <Fragment index={3} focusMode="highlight">
                <div className="panel-box" style={{ borderColor: 'var(--purple-border)' }}>
                  <div className="panel-box-title" style={{ color: 'var(--purple)' }}>
                    3. Runtimes, Async I/O &amp; DST (Ch 8–10)
                  </div>
                  <p style={{ margin: 0, fontSize: '0.82rem', color: 'var(--text-secondary)' }}>
                    Modern fleets run work-stealing M:N schedulers (Go GMP, Tokio, Java 24 JEP 491 Virtual Threads),
                    thread-per-core <code>io_uring</code> engines (Seastar/ScyllaDB), and{' '}
                    <strong>Deterministic Simulation Testing (DST)</strong> (<code>MadSim</code>, <code>Turmoil</code>,
                    Antithesis).
                  </p>
                </div>
              </Fragment>
            </div>
          ),
          notes: (
            <>
              <p>
                Chapter 1 gave you the formal bedrock—everything in Chapters 2 through 10 builds directly on these
                axioms:
              </p>
              <ul>
                <li>
                  <strong>Chapter 2:</strong> Drops the "Sequential Consistency hardware" assumption from Section 1.1.2
                  and explains how compilers and store buffers reorder loads/stores unless constrained by{' '}
                  <code>acquire</code>/<code>release</code>/<code>seq_cst</code>.
                </li>
                <li>
                  <strong>Chapters 3–7:</strong> Scale blocking locks across NUMA sockets (Ch 3), formalize
                  Transactional Memory &amp; Opacity (Ch 4), build lock-free stacks/queues with Safe Memory Reclamation
                  (Ch 5), deliver Elimination, Wait-Free Helping &amp; Durable Linearizability over NVRAM/<code>CXL.mem</code>{' '}
                  (Ch 6), and scale concurrent maps, SkipLists &amp; Optimistic Lock Coupling (Ch 7).
                </li>
                <li>
                  <strong>Chapters 8–9:</strong> Shift from correctness of single objects to scheduling millions of tasks
                  (work-stealing deques, async state machines, and thread-per-core <code>io_uring</code>).
                </li>
                <li>
                  <strong>Chapter 10:</strong> Teaches systematic verification—Vector Clocks (FastTrack), DPOR model
                  checkers (<code>loom</code>/<code>shuttle</code>), <code>TLA+</code>, and Deterministic Simulation Testing.
                </li>
              </ul>
            </>
          ),
        },
        {
          id: 'check-consensus-and-progress',
          title: 'Diagnostic Check: Consensus Hierarchy & Progress Guarantees',
          subtitle: 'Predict → Observe → Explain',
          tag: 'Retrieval Check · Section 1.2.3',
          takeaway:
            'Lock-freedom guarantees system-wide progress despite stalled threads, while Wait-free implementations require CN ≥ N objects (CAS/LL-SC) rather than R/W registers (CN = 1).',
          visual: (
            <CheckQuestion
              scenario="A lock-free FIFO queue uses atomic CAS (Consensus Number ∞). Thread T1 starts enqueue(X), is preempted by the OS scheduler for 50 ms mid-step, while T2 and T3 invoke enqueue(Y) and dequeue()."
              prompt="What does the Lock-Free guarantee ensure during T1's pause—and why could this queue not be wait-free from Read/Write registers alone?"
              options={[
                {
                  id: 'a',
                  label: 'T1 finishes within O(1) steps; R/W registers lack memory barriers',
                  detail: 'Wait-freedom bounds every thread even when paused by the kernel.',
                },
                {
                  id: 'b',
                  label: 'T2 and T3 block for 50 ms; R/W registers violate Burns-Lynch bounds',
                  detail: 'Only blocking locks let threads recover after OS thread crashes.',
                },
                {
                  id: 'c',
                  label: 'T2 or T3 makes system-wide progress; R/W registers have CN = 1',
                  detail: 'R/W registers cannot solve 2-thread wait-free consensus or queues.',
                },
                {
                  id: 'd',
                  label: 'Every operation finishes in 1 step; R/W registers only support CAS',
                  detail: 'Wait-free queues require hardware Fetch-and-Add with CN equal to 1.',
                },
              ]}
              correctId="c"
              explanation="Lock-freedom guarantees that while T1 is preempted, T2 and T3 never block on T1—at least one active thread completes its operation in finite steps (system-wide progress). Wait-free queues for N ≥ 2 threads cannot be built from atomic Read/Write registers alone because Read/Write registers have Consensus Number 1, whereas a wait-free FIFO queue has Consensus Number 2 (and requires CAS/LL-SC for N ≥ 3)."
            />
          ),
          notes: (
            <>
              <p>
                <strong>Walkthrough of Progress vs. Consensus Power:</strong> Option A confuses <em>Wait-Free</em>{' '}
                (every thread finishes in bounded steps, even <code>T1</code> if running) with <em>Lock-Free</em>{' '}
                (the system as a whole keeps advancing while <code>T1</code> is paused by the OS). It also confuses
                memory ordering barriers with synchronization power: even on an ideal Sequentially Consistent machine,
                atomic Read/Write registers still only have Consensus Number <code>CN = 1</code> and cannot solve
                wait-free 2-thread consensus.
              </p>
              <p>
                Option B wrongly describes a blocking lock, and Option D swaps Consensus Numbers (<code>FAA</code> has{' '}
                <code>CN = 2</code>, not <code>1</code>). Only Option C gets both halves right: Lock-Freedom keeps{' '}
                <code>T2</code> and <code>T3</code> advancing while <code>T1</code> stalls, and implementing wait-free
                queues for <code>N ≥ 3</code> threads requires an object with <code>CN ≥ N</code> such as{' '}
                <code>CAS</code> or <code>LL/SC</code>.
              </p>
            </>
          ),
        },
      ],
    },
  ],
};
