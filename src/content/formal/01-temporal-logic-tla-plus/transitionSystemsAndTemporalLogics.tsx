import type { Topic } from '@/types/content';
import { Callout } from '@/components/Callout';
import {
  CheckQuestion,
  Derivation,
  Fragment,
  MathFormula,
  StateTrace,
} from '@/primitives';

function TransitionSystemSvg() {
  return (
    <svg
      viewBox="0 0 820 220"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 820, margin: '0 auto' }}
      role="img"
      aria-label="State-Transition System tuple (S, I, N) showing initial states, reachable transitions, and an infinite execution behavior sigma"
    >
      <defs>
        <marker id="ts-arr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--accent)" />
        </marker>
        <marker id="ts-arr-ok" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--ok)" />
        </marker>
        <marker id="ts-arr-danger" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--danger)" />
        </marker>
      </defs>

      {/* Left Panel: State Graph (S, I, N) */}
      <rect x="14" y="10" width="444" height="200" rx="10" fill="var(--bg-elevated)" stroke="var(--accent)" strokeWidth="1.6" />
      <text x="30" y="33" fontSize="12" fontWeight="700" fill="var(--accent)">
        A. State-Transition System (S, I, N)
      </text>
      <text x="30" y="50" fontSize="10" fill="var(--text-muted)">
        States S, Initial states I ⊆ S, Next-state relation N ⊆ S × S
      </text>

      {/* s0 (Init) */}
      <circle cx="88" cy="122" r="30" fill="var(--ok-soft)" stroke="var(--ok)" strokeWidth="2" />
      <text x="88" y="118" textAnchor="middle" fontSize="11" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
        s0 ∈ I
      </text>
      <text x="88" y="133" textAnchor="middle" fontSize="9.2" fontFamily="var(--font-mono)" fill="var(--ok)">
        x=0, y=0
      </text>

      {/* s1 */}
      <circle cx="220" cy="86" r="28" fill="var(--accent-soft)" stroke="var(--accent)" strokeWidth="1.7" />
      <text x="220" y="83" textAnchor="middle" fontSize="11" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
        s1
      </text>
      <text x="220" y="98" textAnchor="middle" fontSize="9.2" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        x=1, y=0
      </text>

      {/* s2 */}
      <circle cx="220" cy="166" r="28" fill="var(--teal-soft)" stroke="var(--teal)" strokeWidth="1.7" />
      <text x="220" y="163" textAnchor="middle" fontSize="11" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
        s2
      </text>
      <text x="220" y="178" textAnchor="middle" fontSize="9.2" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        x=0, y=1
      </text>

      {/* s3 (Rare Bug State) */}
      <circle cx="382" cy="122" r="32" fill="var(--danger-soft)" stroke="var(--danger)" strokeWidth="2" />
      <text x="382" y="118" textAnchor="middle" fontSize="11" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--danger)">
        s3 (Bug)
      </text>
      <text x="382" y="133" textAnchor="middle" fontSize="9.2" fontFamily="var(--font-mono)" fill="var(--danger)">
        x=1, y=1
      </text>

      {/* Transitions */}
      <line x1="118" y1="113" x2="188" y2="92" stroke="var(--accent)" strokeWidth="1.8" markerEnd="url(#ts-arr)" />
      <line x1="118" y1="131" x2="188" y2="156" stroke="var(--accent)" strokeWidth="1.8" markerEnd="url(#ts-arr)" />
      <line x1="248" y1="92" x2="346" y2="115" stroke="var(--danger)" strokeWidth="1.8" markerEnd="url(#ts-arr-danger)" />
      <path d="M 248 166 Q 312 162 348 136" fill="none" stroke="var(--accent)" strokeWidth="1.6" markerEnd="url(#ts-arr)" />
      <path d="M 220 138 L 220 118" fill="none" stroke="var(--ok)" strokeWidth="1.5" strokeDasharray="3 3" markerEnd="url(#ts-arr-ok)" />

      <text x="148" y="92" fontSize="9" fontFamily="var(--font-mono)" fill="var(--text-muted)">A</text>
      <text x="148" y="158" fontSize="9" fontFamily="var(--font-mono)" fill="var(--text-muted)">B</text>
      <text x="300" y="94" fontSize="9" fontFamily="var(--font-mono)" fill="var(--danger)">race!</text>

      {/* Right Panel: Execution Traces / Behaviors */}
      <rect x="476" y="10" width="330" height="200" rx="10" fill="var(--bg-elevated)" stroke="var(--border-strong)" strokeWidth="1.6" />
      <text x="494" y="33" fontSize="12" fontWeight="700" fill="var(--text)">
        B. Behaviors σ = s₀ → s₁ → s₂ → …
      </text>
      <text x="494" y="50" fontSize="10" fill="var(--text-muted)">
        Testing samples 1 path; model checking covers ALL
      </text>

      {/* Unit test path */}
      <rect x="494" y="68" width="294" height="52" rx="7" fill="var(--ok-soft)" stroke="var(--ok-border)" />
      <text x="506" y="87" fontSize="10.2" fontWeight="700" fill="var(--ok)">
        Unit Test Trace σ₁ (Passes ✓)
      </text>
      <text x="506" y="106" fontSize="10" fontFamily="var(--font-mono)" fill="var(--text)">
        s0 → s2 → s1 → s0 → s2 → …
      </text>

      {/* Adversarial interleaving path */}
      <rect x="494" y="134" width="294" height="58" rx="7" fill="var(--danger-soft)" stroke="var(--danger-border)" />
      <text x="506" y="154" fontSize="10.2" fontWeight="700" fill="var(--danger)">
        Rare Interleaving σ₂ (Fails ✗)
      </text>
      <text x="506" y="172" fontSize="10" fontFamily="var(--font-mono)" fill="var(--text)">
        s0 → s1 → s3  (breaks invariant!)
      </text>
      <text x="506" y="185" fontSize="9" fill="var(--text-muted)">
        Exhaustive search finds s3 automatically
      </text>
    </svg>
  );
}

function SafetyVsLivenessSvg() {
  return (
    <svg
      viewBox="0 0 820 206"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 820, margin: '0 auto' }}
      role="img"
      aria-label="Comparison of a finite counterexample prefix refuting a Safety property versus an infinite lasso counterexample refuting a Liveness property"
    >
      <defs>
        <marker id="sl-arr-d" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--danger)" />
        </marker>
        <marker id="sl-arr-w" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--warn)" />
        </marker>
      </defs>

      {/* Top: Safety Counterexample (Finite Prefix) */}
      <rect x="14" y="10" width="792" height="86" rx="10" fill="var(--bg-elevated)" stroke="var(--danger)" strokeWidth="1.5" />
      <text x="30" y="31" fontSize="11.5" fontWeight="700" fill="var(--danger)">
        Safety Violation ("Nothing Bad Ever Happens") — Refuted by a FINITE Prefix
      </text>

      {[
        { x: 34, label: 's0: Init', bad: false },
        { x: 170, label: 's1: Req', bad: false },
        { x: 306, label: 's2: Race', bad: false },
        { x: 442, label: 's3: 2 Leaders!', bad: true },
      ].map((n, idx, arr) => (
        <g key={n.label}>
          <rect
            x={n.x}
            y="45"
            width="106"
            height="34"
            rx="6"
            fill={n.bad ? 'var(--danger-soft)' : 'var(--bg-subtle)'}
            stroke={n.bad ? 'var(--danger)' : 'var(--border-strong)'}
            strokeWidth={n.bad ? 2 : 1.4}
          />
          <text
            x={n.x + 53}
            y="66"
            textAnchor="middle"
            fontSize="10.2"
            fontWeight="700"
            fontFamily="var(--font-mono)"
            fill={n.bad ? 'var(--danger)' : 'var(--text)'}
          >
            {n.label}
          </text>
          {idx < arr.length - 1 && (
            <line
              x1={n.x + 106}
              y1="62"
              x2={arr[idx + 1].x - 4}
              y2="62"
              stroke="var(--danger)"
              strokeWidth="1.8"
              markerEnd="url(#sl-arr-d)"
            />
          )}
        </g>
      ))}
      <text x="568" y="60" fontSize="10.2" fontWeight="600" fill="var(--danger)">
        Irreversible! No future suffix
      </text>
      <text x="568" y="75" fontSize="10.2" fill="var(--text-secondary)">
        can ever repair s3 once reached.
      </text>

      {/* Bottom: Liveness Counterexample (Infinite Lasso) */}
      <rect x="14" y="108" width="792" height="88" rx="10" fill="var(--bg-elevated)" stroke="var(--warn)" strokeWidth="1.5" />
      <text x="30" y="129" fontSize="11.5" fontWeight="700" fill="var(--warn)">
        Liveness Violation ("Something Good Eventually Happens") — Needs an INFINITE Lasso (Stem + Cycle)
      </text>

      <rect x="34" y="144" width="96" height="34" rx="6" fill="var(--bg-subtle)" stroke="var(--border-strong)" strokeWidth="1.4" />
      <text x="82" y="165" textAnchor="middle" fontSize="10.2" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
        s0: Init
      </text>
      <line x1="130" y1="161" x2="168" y2="161" stroke="var(--warn)" strokeWidth="1.8" markerEnd="url(#sl-arr-w)" />

      <rect x="174" y="144" width="114" height="34" rx="6" fill="var(--warn-soft)" stroke="var(--warn)" strokeWidth="1.8" />
      <text x="231" y="165" textAnchor="middle" fontSize="10.2" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
        s1: Waiting
      </text>
      <line x1="288" y1="161" x2="328" y2="161" stroke="var(--warn)" strokeWidth="1.8" markerEnd="url(#sl-arr-w)" />

      <rect x="334" y="144" width="128" height="34" rx="6" fill="var(--warn-soft)" stroke="var(--warn)" strokeWidth="1.8" />
      <text x="398" y="165" textAnchor="middle" fontSize="10.2" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
        s2: Rival Acts
      </text>

      {/* Cycle return arrow below/above */}
      <path d="M 398 144 Q 314 126 238 142" fill="none" stroke="var(--warn)" strokeWidth="1.9" markerEnd="url(#sl-arr-w)" />
      <text x="484" y="158" fontSize="10.2" fontWeight="600" fill="var(--warn)">
        Infinite loop (s1 → s2)^ω!
      </text>
      <text x="484" y="174" fontSize="10" fill="var(--text-secondary)">
        Any finite prefix could still succeed later.
      </text>
    </svg>
  );
}

function LtlOperatorsTimelineSvg() {
  const rows = [
    {
      op: '□ P  (Always / G P)',
      desc: 'P holds at EVERY state s₀, s₁, s₂, …',
      states: ['P', 'P', 'P', 'P', 'P'],
      tone: 'ok' as const,
    },
    {
      op: '◇ P  (Eventually / F P)',
      desc: 'P holds at SOME state sₖ (k ≥ 0)',
      states: ['¬P', '¬P', 'P', '¬P', '¬P'],
      tone: 'accent' as const,
    },
    {
      op: 'P U Q  (P Until Q)',
      desc: 'Q holds eventually, and P holds until then',
      states: ['P', 'P', 'P', 'Q', '·'],
      tone: 'teal' as const,
    },
    {
      op: '□◇ P  (Infinitely Often)',
      desc: 'P recurs forever (never permanently stops)',
      states: ['P', '¬P', 'P', '¬P', 'P'],
      tone: 'purple' as const,
    },
    {
      op: '◇□ P  (Eventually Forever)',
      desc: 'Stabilizes: after finite k, P holds forever',
      states: ['¬P', '¬P', 'P', 'P', 'P'],
      tone: 'warn' as const,
    },
  ];

  const toneColors = {
    ok: { fill: 'var(--ok-soft)', stroke: 'var(--ok)' },
    accent: { fill: 'var(--accent-soft)', stroke: 'var(--accent)' },
    teal: { fill: 'var(--teal-soft)', stroke: 'var(--teal)' },
    purple: { fill: 'var(--purple-soft)', stroke: 'var(--purple)' },
    warn: { fill: 'var(--warn-soft)', stroke: 'var(--warn)' },
  };

  return (
    <svg
      viewBox="0 0 820 232"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 820, margin: '0 auto' }}
      role="img"
      aria-label="Linear Temporal Logic operators Always, Eventually, Until, Infinitely Often, and Eventually Forever depicted along discrete state timelines"
    >
      <rect x="14" y="8" width="792" height="216" rx="10" fill="var(--bg-elevated)" stroke="var(--border-strong)" strokeWidth="1.5" />
      <text x="30" y="30" fontSize="11.5" fontWeight="700" fill="var(--text)">
        Linear Temporal Logic (LTL) Path Semantics along σ = s₀ → s₁ → s₂ → s₃ → s₄ → …
      </text>

      {rows.map((row, rIdx) => {
        const y = 46 + rIdx * 35;
        const c = toneColors[row.tone];
        return (
          <g key={row.op}>
            <text x="30" y={y + 18} fontSize="10.8" fontWeight="700" fontFamily="var(--font-mono)" fill={c.stroke}>
              {row.op}
            </text>
            {row.states.map((st, sIdx) => {
              const cx = 250 + sIdx * 62;
              const active = st === 'P' || st === 'Q';
              return (
                <g key={`${row.op}-${sIdx}`}>
                  {sIdx < 4 && (
                    <line x1={cx + 16} y1={y + 14} x2={cx + 46} y2={y + 14} stroke="var(--border-strong)" strokeWidth="1.4" />
                  )}
                  <circle
                    cx={cx}
                    cy={y + 14}
                    r="13"
                    fill={active ? c.fill : 'var(--bg-subtle)'}
                    stroke={active ? c.stroke : 'var(--border-strong)'}
                    strokeWidth={active ? 1.8 : 1.2}
                  />
                  <text
                    x={cx}
                    y={y + 18}
                    textAnchor="middle"
                    fontSize="9.8"
                    fontWeight="700"
                    fontFamily="var(--font-mono)"
                    fill={active ? c.stroke : 'var(--text-muted)'}
                  >
                    {st}
                  </text>
                </g>
              );
            })}
            <text x="536" y={y + 18} fontSize="9.8" fill="var(--text-secondary)">
              {row.desc}
            </text>
          </g>
        );
      })}
    </svg>
  );
}

function CtlVsLtlTreeSvg() {
  return (
    <svg
      viewBox="0 0 820 218"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 820, margin: '0 auto' }}
      role="img"
      aria-label="Comparison between Linear Temporal Logic single-path traces and Computation Tree Logic branching computation trees with existential and universal path quantifiers"
    >
      <defs>
        <marker id="ctl-arr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--accent)" />
        </marker>
        <marker id="ctl-arr-ok" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--ok)" />
        </marker>
      </defs>

      {/* Left: LTL (Universal over linear traces) */}
      <rect x="14" y="10" width="384" height="198" rx="10" fill="var(--bg-elevated)" stroke="var(--accent)" strokeWidth="1.6" />
      <text x="30" y="33" fontSize="11.8" fontWeight="700" fill="var(--accent)">
        A. Linear Time (LTL): Set of Individual Traces
      </text>
      <text x="30" y="50" fontSize="9.8" fill="var(--text-muted)">
        Evaluates φ on EACH trace σ independently (implicit ∀ paths)
      </text>

      {[
        { y: 78, lbl: 'σ₁: s₀ → s₁ → s₂ → s₂ → …', ok: true },
        { y: 118, lbl: 'σ₂: s₀ → s₁ → s₃ → s₃ → …', ok: true },
        { y: 158, lbl: 'σ₃: s₀ → s₄ → s₄ → s₄ → …', ok: false },
      ].map((row) => (
        <g key={row.lbl}>
          <rect
            x="30"
            y={row.y}
            width="352"
            height="28"
            rx="6"
            fill={row.ok ? 'var(--accent-soft)' : 'var(--danger-soft)'}
            stroke={row.ok ? 'var(--accent-border)' : 'var(--danger-border)'}
          />
          <text
            x="44"
            y={row.y + 18}
            fontSize="10.2"
            fontFamily="var(--font-mono)"
            fontWeight="600"
            fill={row.ok ? 'var(--text)' : 'var(--danger)'}
          >
            {row.lbl}
          </text>
        </g>
      ))}
      <text x="30" y="199" fontSize="9.5" fill="var(--text-secondary)">
        Cannot say: "from any state, a reset branch STILL exists"
      </text>

      {/* Right: CTL (Branching Computation Tree) */}
      <rect x="418" y="10" width="388" height="198" rx="10" fill="var(--bg-elevated)" stroke="var(--purple)" strokeWidth="1.6" />
      <text x="434" y="33" fontSize="11.8" fontWeight="700" fill="var(--purple)">
        B. Branching Time (CTL): Computation Tree + A / E
      </text>
      <text x="434" y="50" fontSize="9.8" fill="var(--text-muted)">
        Quantifies at EVERY branching node: A (all paths) vs. E (some path)
      </text>

      {/* Root s0 */}
      <circle cx="486" cy="122" r="20" fill="var(--purple-soft)" stroke="var(--purple)" strokeWidth="1.8" />
      <text x="486" y="126" textAnchor="middle" fontSize="10.5" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
        s0
      </text>

      {/* Branch 1: s1 */}
      <line x1="504" y1="112" x2="564" y2="86" stroke="var(--accent)" strokeWidth="1.7" markerEnd="url(#ctl-arr)" />
      <circle cx="586" cy="80" r="19" fill="var(--bg-subtle)" stroke="var(--border-strong)" strokeWidth="1.5" />
      <text x="586" y="84" textAnchor="middle" fontSize="10.2" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
        s1
      </text>

      {/* Branch 1 children */}
      <line x1="605" y1="74" x2="672" y2="66" stroke="var(--ok)" strokeWidth="1.7" markerEnd="url(#ctl-arr-ok)" />
      <rect x="680" y="53" width="106" height="26" rx="6" fill="var(--ok-soft)" stroke="var(--ok)" strokeWidth="1.6" />
      <text x="733" y="70" textAnchor="middle" fontSize="9.6" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--ok)">
        reset ✓ (EF)
      </text>

      <line x1="604" y1="86" x2="672" y2="104" stroke="var(--accent)" strokeWidth="1.6" markerEnd="url(#ctl-arr)" />
      <rect x="680" y="92" width="106" height="26" rx="6" fill="var(--bg-subtle)" stroke="var(--border-strong)" />
      <text x="733" y="109" textAnchor="middle" fontSize="9.6" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        work loop
      </text>

      {/* Branch 2: s2 */}
      <line x1="504" y1="132" x2="564" y2="156" stroke="var(--accent)" strokeWidth="1.7" markerEnd="url(#ctl-arr)" />
      <circle cx="586" cy="162" r="19" fill="var(--bg-subtle)" stroke="var(--border-strong)" strokeWidth="1.5" />
      <text x="586" y="166" textAnchor="middle" fontSize="10.2" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
        s2
      </text>

      <line x1="605" y1="162" x2="672" y2="162" stroke="var(--ok)" strokeWidth="1.7" markerEnd="url(#ctl-arr-ok)" />
      <rect x="680" y="149" width="106" height="26" rx="6" fill="var(--ok-soft)" stroke="var(--ok)" strokeWidth="1.6" />
      <text x="733" y="166" textAnchor="middle" fontSize="9.6" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--ok)">
        reset ✓ (EF)
      </text>

      <text x="434" y="199" fontSize="9.5" fontWeight="600" fill="var(--purple)">
        AG EF reset: holds in CTL (every reachable state can still reset)
      </text>
    </svg>
  );
}

export const transitionSystemsAndTemporalLogicsTopic: Topic = {
  id: 'transition-systems-and-temporal-logics',
  number: '2.1',
  title: 'Transition Systems, Safety/Liveness & Temporal Logics',
  summary:
    'Formalize programs as state-transition systems (S, I, N), decompose specifications into Safety and Liveness (Alpern–Schneider), and master Linear Temporal Logic (LTL) vs. Computation Tree Logic (CTL).',
  status: 'ready',
  sections: [
    {
      id: 'state-transition-safety-liveness',
      number: '2.1.1',
      title: 'State-Transition Systems, Behaviors & Safety vs. Liveness',
      depth: 'concept',
      summary:
        'Why exhaustive state-space exploration catches rare interleavings that testing misses, and how every temporal specification splits cleanly into Safety and Liveness.',
      prerequisites: ['formal-04-logic-transitions (Chapter 1: Propositional & Predicate Logic, Transition Systems & Invariants)'],
      terms: [
        'State-Transition System',
        'Behavior (Trace)',
        'Safety Property',
        'Liveness Property',
        'Alpern–Schneider Theorem',
      ],
      slides: [
        {
          id: 'why-formal-state-transition-systems',
          title: 'State-Transition Systems: Exhausting Every Interleaving',
          subtitle: 'Modeling distributed and concurrent software mathematically as (S, I, N) rather than sampling tests',
          tag: 'Concept · State Machines',
          fragments: 2,
          takeaway:
            'A program’s formal semantics is a state-transition system (S, I, N) whose executions are infinite behaviors σ; model checking explores all reachable paths, not just lucky test runs.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
              <TransitionSystemSvg />
              <div className="lab-grid-2">
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box">
                    <div className="panel-box-title">1. The State-Transition Tuple (S, I, N)</div>
                    <p style={{ margin: 0, fontSize: '0.82rem', color: 'var(--text-secondary)' }}>
                      A <strong>state</strong> <MathFormula tex="s \in S" /> is a total assignment of values to every
                      system variable (program counters, message buffers, registers).{' '}
                      <MathFormula tex="I \subseteq S" /> defines legal initial states, and the{' '}
                      <strong>next-state relation</strong> <MathFormula tex="N \subseteq S \times S" /> defines every
                      atomic transition <MathFormula tex="(s, s') \in N" />.
                    </p>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--accent-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--accent)' }}>
                      2. Behaviors vs. Ad-Hoc Testing
                    </div>
                    <p style={{ margin: 0, fontSize: '0.82rem', color: 'var(--text-secondary)' }}>
                      A <strong>behavior</strong> <MathFormula tex="\sigma = s_0 \to s_1 \to s_2 \to \dots" /> is an
                      infinite sequence of states starting in <MathFormula tex="s_0 \in I" /> with{' '}
                      <MathFormula tex="(s_i, s_{i+1}) \in N" />. Unit tests sample a handful of behaviors under fixed
                      Operating System (OS) schedules; formal verification reasons over <em>all</em> behaviors
                      simultaneously.
                    </p>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                Distributed protocols and lock-free algorithms rarely fail on the common path. They fail when a packet
                is delayed, a leader restarts during a Remote Procedure Call (RPC), and an OS thread preempts between two
                instructions. Because nondeterministic schedulers and networks create exponentially many interleavings,
                traditional testing only scratches the surface.
              </p>
              <p>
                By abstracting the design into a <strong>state-transition system</strong>{' '}
                <MathFormula tex="(S, I, N)" />, we turn "debugging rare races" into a precise mathematical question:
                starting from <MathFormula tex="I" /> and following edges in <MathFormula tex="N" />, does{' '}
                <em>every</em> infinite behavior <MathFormula tex="\sigma" /> satisfy our specification{' '}
                <MathFormula tex="\Phi" />?
              </p>
              <Callout kind="invariant" title="Terminating Programs as Infinite Behaviors">
                What if a protocol terminates in state <MathFormula tex="s_k" />? Formal models still represent traces as
                infinite sequences by appending infinite self-loops{' '}
                <MathFormula tex="s_k \to s_k \to s_k \to \dots" /> (called <strong>stuttering steps</strong> in TLA+).
                That uniformity lets a single temporal logic handle both halting and non-halting reactive systems!
              </Callout>
            </>
          ),
          terms: ['State-Transition System', 'Behavior (Trace)'],
          references: [
            {
              label: 'Specifying Systems: The TLA+ Language and Tools for Hardware and Software Engineers',
              authors: 'Lamport, L.',
              venue: 'Addison-Wesley',
              year: 2002,
            },
            {
              label: 'Principles of Model Checking',
              authors: 'Baier, C. & Katoen, J.-P.',
              venue: 'MIT Press',
              year: 2008,
            },
          ],
        },
        {
          id: 'safety-vs-liveness-alpern-schneider',
          title: 'Safety vs. Liveness: The Alpern–Schneider Decomposition',
          subtitle: 'Finite-prefix counterexamples vs. infinite-lasso counterexamples',
          tag: 'Concept · Property Classes',
          fragments: 2,
          takeaway:
            'Safety ("nothing bad happens") can always be disproved by a finite prefix; Liveness ("something good eventually happens") requires an infinite suffix, and Alpern–Schneider proves every property is Safety ∩ Liveness.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
              <SafetyVsLivenessSvg />
              <div className="lab-grid-2">
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box">
                    <div className="panel-box-title">1. Safety vs. Liveness Intuition</div>
                    <div className="kv-list" style={{ fontSize: '0.81rem' }}>
                      <div>
                        <strong style={{ color: 'var(--danger)' }}>Safety:</strong> "Nothing bad ever happens" (mutual
                        exclusion, type safety, no split-brain commits). If violated, a <strong>finite prefix</strong>{' '}
                        <MathFormula tex="s_0 \dots s_k" /> witnesses the bad state permanently.
                      </div>
                      <div>
                        <strong style={{ color: 'var(--warn)' }}>Liveness:</strong> "Something good eventually
                        happens" (termination, lock acquisition, message delivery). Any finite prefix can be extended
                        to succeed later—only an <strong>infinite lasso</strong> refutes it!
                      </div>
                    </div>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <Derivation
                    title="2. Alpern–Schneider Theorem (1985)"
                    revealAllByDefault={false}
                    steps={[
                      {
                        label: 'Safety as Closure',
                        tex: 'P_{\\text{safe}} = \\{ \\sigma \\mid \\forall k \\ge 0,\\; \\sigma[0..k] \\text{ is extendable to } P \\}',
                        note: 'In the Cantor topology over infinite traces, Safety properties are exactly the closed sets.',
                      },
                      {
                        label: 'Liveness as Density',
                        tex: '\\forall \\text{ finite prefix } \\alpha,\\; \\exists \\beta \\text{ infinite}:\\; \\alpha \\cdot \\beta \\in P_{\\text{live}}',
                        note: 'Every finite prefix can still be rescued into a valid infinite trace (dense sets).',
                      },
                      {
                        label: 'Decomposition Law',
                        tex: '\\forall P \\subseteq S^\\omega:\\quad P = P_{\\text{safe}} \\cap P_{\\text{live}}',
                        note: 'Every specification P is uniquely the conjunction of a Safety property and a Liveness property.',
                      },
                    ]}
                  />
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                Leslie Lamport introduced the informal terms <em>Safety</em> and <em>Liveness</em> in 1977; Bowen
                Alpern and Fred Schneider formalized them topologically in 1985:
              </p>
              <ul>
                <li>
                  <strong>Why "bounded response" is actually Safety!</strong> Watch out for a classic interview trap:
                  "Every request gets a response within 50 ms" (or within 10 steps) is a <strong>Safety</strong>{' '}
                  property, NOT Liveness! Why? Because if 51 ms pass without a response, that finite prefix already
                  irreversibly violates the bound. True Liveness says "eventually responds" with no finite deadline.
                </li>
                <li>
                  <strong>Why Safety is cheaper to model check:</strong> Checking an invariant{' '}
                  <MathFormula tex="\forall s \text{ reachable}: \text{Inv}(s)" /> only needs reachability
                  (Breadth-First Search), whereas Liveness requires searching for infinite loops (Strongly Connected
                  Components) under fairness assumptions.
                </li>
              </ul>
              <Callout kind="pitfall" title="Trivial Specs Can Satisfy Safety by Doing Nothing">
                A system that deadlocks in its initial state <MathFormula tex="s_0" /> never reaches a bad state, so it
                vacuously satisfies every Safety invariant! That is why real specs pair Safety ("never two leaders")
                with Liveness ("eventually a leader is elected").
              </Callout>
            </>
          ),
          terms: ['Safety Property', 'Liveness Property', 'Alpern–Schneider Theorem'],
          references: [
            {
              label: 'Defining Liveness',
              authors: 'Alpern, B. & Schneider, F. B.',
              venue: 'Information Processing Letters, 21(4), pp. 181–185',
              year: 1985,
            },
            {
              label: 'Proving the Correctness of Multiprocess Programs',
              authors: 'Lamport, L.',
              venue: 'IEEE Transactions on Software Engineering, SE-3(2), pp. 125–143',
              year: 1977,
            },
          ],
        },
        {
          id: 'check-safety-vs-liveness',
          title: 'Diagnostic Check: Classifying Safety vs. Liveness',
          subtitle: 'Predict → Observe → Explain',
          tag: 'Retrieval Check · Section 2.1.1',
          fragments: 0,
          takeaway:
            'Any finite-time deadline or invariant is Safety (refutable by a finite prefix); eventual progress without a deadline is Liveness (only refutable by an infinite trace).',
          visual: (
            <CheckQuestion
              scenario="A distributed lock monitor logs a finite 10,000-step prefix where Client C requested the lock at step 5 and has not acquired it by step 10,000."
              prompt="Which property is DEFINITELY violated by this finite 10,000-step prefix alone, and which property CANNOT yet be ruled out?"
              options={[
                {
                  id: 'a',
                  label: 'Eventual lock acquisition (Liveness) is violated; 20-step SLA is still safe',
                  detail: 'Waiting 10,000 steps proves Client C will never acquire the lock.',
                },
                {
                  id: 'b',
                  label: 'Bounded acquisition ≤ 100 steps (Safety) is violated; Eventual acquisition (Liveness) is NOT yet refuted',
                  detail: 'Step 10,000 is a finite prefix—it refutes bounded Safety, while Liveness could still hold at step 10,001.',
                },
                {
                  id: 'c',
                  label: 'Mutual exclusion (Safety) is violated; Bounded acquisition is Liveness',
                  detail: 'Any delay past 100 steps causes two clients to hold the lock at once.',
                },
                {
                  id: 'd',
                  label: 'Both Safety and Liveness are uncheckable from finite prefixes',
                  detail: 'Alpern–Schneider states both classes require infinite traces to refute.',
                },
              ]}
              correctId="b"
              explanation="By Alpern–Schneider's definition, a finite prefix can ONLY refute a Safety property—specifically, 'C acquires within 100 steps' is already broken by step 105. By contrast, pure Liveness ('C eventually acquires the lock') cannot be refuted by any finite prefix because step 10,001 could still grant the lock; refuting Liveness requires an infinite loop where C never acquires it."
            />
          ),
          notes: (
            <>
              <p>
                Keep the litmus test sharp: ask yourself, <em>"Could an execution resume after step 10,000 and still
                satisfy the property?"</em> If YES, the property has a Liveness component. If NO—the violation is
                already sealed in stone—it is Safety!
              </p>
            </>
          ),
        },
      ],
    },
    {
      id: 'ltl-and-ctl-temporal-logics',
      number: '2.1.2',
      title: 'Linear Temporal Logic (LTL) vs. Computation Tree Logic (CTL)',
      depth: 'mechanism',
      summary:
        'Master temporal modalities (□, ◇, U, ○, ↝) over infinite traces in LTL, contrast them with branching-time path quantifiers (A, E) in CTL, and identify what each logic can and cannot express.',
      prerequisites: ['Section 2.1.1 (State-Transition Systems & Safety/Liveness)'],
      terms: [
        'Linear Temporal Logic (LTL)',
        'Always (□) & Eventually (◇)',
        'Leads-To (↝)',
        'Computation Tree Logic (CTL)',
        'Path Quantifiers (A, E)',
      ],
      slides: [
        {
          id: 'ltl-always-eventually-until-leads-to',
          title: 'Linear Temporal Logic (LTL): □, ◇, U, ○ & Leads-To (↝)',
          subtitle: 'Reasoning about infinite linear paths σ = s₀ → s₁ → s₂ → … without explicit timestamps',
          tag: 'Mechanism · Linear Time',
          fragments: 2,
          takeaway:
            'LTL evaluates formulas along single infinite paths: □ (Always), ◇ (Eventually), ○ (Next), U (Until), and the crucial responsiveness idiom P ↝ Q ≡ □(P ⇒ ◇Q).',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
              <LtlOperatorsTimelineSvg />
              <div className="lab-grid-2">
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box">
                    <div className="panel-box-title">1. Core LTL Operators (Pnueli 1977)</div>
                    <div className="kv-list" style={{ fontSize: '0.8rem' }}>
                      <div>
                        <MathFormula tex="\square P" /> (<code>G P</code>, Always): <MathFormula tex="P" /> holds at{' '}
                        <MathFormula tex="s_i" /> for all <MathFormula tex="i \ge 0" />.
                      </div>
                      <div>
                        <MathFormula tex="\lozenge P" /> (<code>F P</code>, Eventually): <MathFormula tex="P" /> holds at
                        some <MathFormula tex="s_i" /> (<MathFormula tex="i \ge 0" />). Duality:{' '}
                        <MathFormula tex="\lozenge P \equiv \neg \square \neg P" />.
                      </div>
                      <div>
                        <MathFormula tex="\bigcirc P" /> (<code>X P</code>, Next): <MathFormula tex="P" /> holds at{' '}
                        <MathFormula tex="s_1" />.
                      </div>
                      <div>
                        <MathFormula tex="P \;\mathcal{U}\; Q" /> (Until): <MathFormula tex="\lozenge Q" /> holds and{' '}
                        <MathFormula tex="P" /> holds at every state strictly before <MathFormula tex="Q" />.
                      </div>
                    </div>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--purple-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--purple)' }}>
                      2. Nesting Idioms: Response, Recurrence &amp; Stability
                    </div>
                    <div className="kv-list" style={{ fontSize: '0.8rem' }}>
                      <div>
                        <strong>Leads-To (<MathFormula tex="P \leadsto Q" />):</strong>{' '}
                        <MathFormula tex="\square(P \Rightarrow \lozenge Q)" /> — every time <MathFormula tex="P" />{' '}
                        occurs, <MathFormula tex="Q" /> must eventually follow (e.g.,{' '}
                        <code>req ↝ ack</code>).
                      </div>
                      <div>
                        <strong>Infinitely Often (<MathFormula tex="\square\lozenge P" />):</strong> For every step{' '}
                        <MathFormula tex="k" />, there is a later <MathFormula tex="j \ge k" /> where{' '}
                        <MathFormula tex="P" /> holds (used in Strong Fairness).
                      </div>
                      <div>
                        <strong>Eventually Forever (<MathFormula tex="\lozenge\square P" />):</strong> After some finite
                        prefix, <MathFormula tex="P" /> never becomes false again (used in Weak Fairness &amp;
                        consensus stabilization).
                      </div>
                    </div>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                Amir Pnueli introduced <strong>Linear Temporal Logic (LTL)</strong> to computer science in 1977 (winning
                the 1996 Turing Award). Notice the stark difference between <MathFormula tex="\square\lozenge P" /> and{' '}
                <MathFormula tex="\lozenge\square P" />:
              </p>
              <ul>
                <li>
                  <MathFormula tex="\lozenge\square P \Rightarrow \square\lozenge P" /> is ALWAYS true: if{' '}
                  <MathFormula tex="P" /> holds forever after step <MathFormula tex="k" />, then it certainly holds
                  infinitely often.
                </li>
                <li>
                  The converse is FALSE: a blinking traffic light satisfies{' '}
                  <MathFormula tex="\square\lozenge \text{green}" /> (green infinitely often), NOT{' '}
                  <MathFormula tex="\lozenge\square \text{green}" /> (stuck green forever)!
                </li>
              </ul>
              <Callout kind="invariant" title="Dualities You Can Rely On">
                Just like <MathFormula tex="\forall" /> and <MathFormula tex="\exists" />, temporal modalities obey
                De Morgan duality: <MathFormula tex="\neg \square P \equiv \lozenge \neg P" /> ("not always P" means
                "eventually not P") and <MathFormula tex="\neg \lozenge P \equiv \square \neg P" /> ("never P" means
                "always not P"). Likewise, <MathFormula tex="\neg (\square\lozenge P) \equiv \lozenge\square \neg P" />!
              </Callout>
            </>
          ),
          terms: ['Linear Temporal Logic (LTL)', 'Always (□) & Eventually (◇)', 'Leads-To (↝)'],
          references: [
            {
              label: 'The Temporal Logic of Programs',
              authors: 'Pnueli, A.',
              venue: '18th Annual IEEE Symposium on Foundations of Computer Science (FOCS), pp. 46–57',
              year: 1977,
            },
          ],
        },
        {
          id: 'ltl-trace-evaluation',
          title: 'Evaluating LTL Formulas Step-by-Step on a Mutex Trace',
          subtitle: 'Checking Safety □¬(cs₀ ∧ cs₁) and Leads-To (req₀ ↝ cs₀) across a real trace',
          tag: 'Mechanism · Trace Semantics',
          fragments: 0,
          takeaway:
            'Safety □Inv checks every state independently; Leads-To P ↝ Q pairs each state where P holds with a downstream witness state where Q holds.',
          visual: (
            <StateTrace
              title="Evaluating LTL Properties Along Execution Trace σ"
              columns={['Variable / Formula', 'Current Value', 'Change']}
              steps={[
                {
                  label: 's0: Init',
                  summary: 'Both processes idle. □¬(cs0 ∧ cs1) holds at s0; req0 is FALSE so req0 ↝ cs0 is vacuously satisfied at s0.',
                  status: 'normal',
                  state: {
                    'pc0 / pc1': 'idle / idle',
                    'lock': 'free',
                    '□¬(cs0 ∧ cs1)': 'TRUE (neither in CS)',
                    'req0 ⇒ ◇cs0': 'TRUE (vacuous: req0 = F)',
                  },
                },
                {
                  label: 's1: P0 Requests',
                  summary: 'P0 sets pc0 = try (req0 = TRUE). Now P0 incurs a proof obligation: ◇cs0 MUST become true at some step j ≥ 1!',
                  status: 'normal',
                  state: {
                    'pc0 / pc1': 'try / idle',
                    'lock': 'free',
                    '□¬(cs0 ∧ cs1)': 'TRUE',
                    'req0 ⇒ ◇cs0': 'OBLIGATION OPEN (needs future cs0)',
                  },
                },
                {
                  label: 's2: P1 Enters First',
                  summary: 'Scheduler picks P1 first: lock becomes P1 while P0 stays in try. Safety still holds, and P0’s ◇cs0 obligation remains open.',
                  status: 'normal',
                  state: {
                    'pc0 / pc1': 'try / cs',
                    'lock': 'P1',
                    '□¬(cs0 ∧ cs1)': 'TRUE (only P1 in CS)',
                    'req0 ⇒ ◇cs0': 'STILL OPEN (waiting for P1 exit)',
                  },
                },
                {
                  label: 's3: P1 Releases Lock',
                  summary: 'P1 exits CS and sets lock = free. No safety violation occurred at any prefix step.',
                  status: 'normal',
                  state: {
                    'pc0 / pc1': 'try / idle',
                    'lock': 'free',
                    '□¬(cs0 ∧ cs1)': 'TRUE',
                    'req0 ⇒ ◇cs0': 'STILL OPEN (lock now free)',
                  },
                },
                {
                  label: 's4: P0 Enters CS',
                  summary: 'P0 acquires lock and enters cs! This state discharges the ◇cs0 obligation from s1, s2, and s3.',
                  status: 'ok',
                  state: {
                    'pc0 / pc1': 'cs / idle',
                    'lock': 'P0',
                    '□¬(cs0 ∧ cs1)': 'TRUE (only P0 in CS)',
                    'req0 ⇒ ◇cs0': 'DISCHARGED ✓ (cs0 reached at s4)',
                  },
                },
              ]}
            />
          ),
          notes: (
            <>
              <p>
                Notice how a single trace <MathFormula tex="\sigma" /> evaluates temporal formulas suffix-by-suffix:
                writing <MathFormula tex="\sigma \models \square(req_0 \Rightarrow \lozenge cs_0)" /> means that for{' '}
                <em>every</em> suffix <MathFormula tex="\sigma[i..]" /> where <MathFormula tex="req_0" /> holds at{' '}
                <MathFormula tex="s_i" />, there exists <MathFormula tex="j \ge i" /> where <MathFormula tex="cs_0" />{' '}
                holds at <MathFormula tex="s_j" />.
              </p>
              <p>
                In this trace, <MathFormula tex="s_4" /> discharges the obligations opened at{' '}
                <MathFormula tex="s_1, s_2, s_3" />. If instead the system looped forever between <MathFormula tex="s_2" />{' '}
                and <MathFormula tex="s_3" /> without ever reaching <MathFormula tex="s_4" />, the trace would fail{' '}
                <MathFormula tex="req_0 \leadsto cs_0" />.
              </p>
            </>
          ),
        },
        {
          id: 'ctl-branching-time-path-quantifiers',
          title: 'Computation Tree Logic (CTL): Branching Time & Path Quantifiers',
          subtitle: 'Why LTL and CTL are incomparable in expressive power—and when AG EF matters',
          tag: 'Mechanism · Branching Time',
          fragments: 2,
          takeaway:
            'CTL pairs path quantifiers A (all paths) and E (some path) directly with every temporal operator (AG, AF, EG, EF); neither LTL nor CTL subsumes the other.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
              <CtlVsLtlTreeSvg />
              <div className="lab-grid-2">
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box">
                    <div className="panel-box-title">1. CTL Syntax: Quantifier + Modality Pairs</div>
                    <p style={{ margin: '0 0 0.45rem', fontSize: '0.81rem', color: 'var(--text-secondary)' }}>
                      In <strong>Computation Tree Logic (CTL)</strong> (Clarke &amp; Emerson 1981), every temporal
                      operator must be immediately preceded by <code>A</code> (for all paths) or <code>E</code> (there
                      exists a path):
                    </p>
                    <div className="kv-list" style={{ fontSize: '0.79rem' }}>
                      <div>
                        <code>AG p</code>: On ALL paths, <code>p</code> holds globally (same as LTL{' '}
                        <MathFormula tex="\square p" />).
                      </div>
                      <div>
                        <code>EF p</code>: There EXISTS a path where <code>p</code> eventually holds (reachability).
                      </div>
                      <div>
                        <code>AF p</code>: On ALL paths, <code>p</code> eventually holds (inevitability).
                      </div>
                      <div>
                        <code>AG EF reset</code>: From every reachable state, a path back to <code>reset</code> still
                        exists (non-blocking recovery!).
                      </div>
                    </div>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--purple-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--purple)' }}>
                      2. LTL vs. CTL Incomparability (Emerson–Halpern 1986)
                    </div>
                    <div className="kv-list" style={{ fontSize: '0.8rem' }}>
                      <div>
                        <strong>CTL can, LTL cannot:</strong> <code>AG EF reset</code> ("you never enter a point of no
                        return"). LTL has no existential <code>E</code> quantifier over future branches!
                      </div>
                      <div>
                        <strong>LTL can, CTL cannot:</strong> <MathFormula tex="\lozenge\square p" /> (<code>FG p</code>
                        , "eventually stabilizes to <code>p</code>") and fairness constraints like{' '}
                        <MathFormula tex="(\square\lozenge \text{en} \Rightarrow \square\lozenge \text{act})" />. In CTL,{' '}
                        <code>AF AG p</code> is strictly <em>stronger</em> than <code>FG p</code>!
                      </div>
                      <div>
                        <strong>CTL* (Computation Tree Logic Star):</strong> Unifies both by allowing arbitrary path
                        formulas inside <code>A(...)</code> and <code>E(...)</code>—at higher model-checking cost.
                      </div>
                    </div>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                A classic surprise for engineers learning formal methods: <strong>LTL is NOT weaker than CTL, and CTL
                is NOT weaker than LTL</strong>—their expressiveness sets overlap but neither contains the other!
              </p>
              <ul>
                <li>
                  Why isn’t CTL’s <code>AF AG p</code> equivalent to LTL’s <MathFormula tex="\lozenge\square p" />?
                  Consider a system where at <MathFormula tex="s_0" /> you can stay at <MathFormula tex="s_0" />{' '}
                  (<MathFormula tex="p = \text{false}" />) or jump to <MathFormula tex="s_1" /> (<MathFormula tex="p = \text{true}" />{' '}
                  forever), and suppose a loop <MathFormula tex="s_0 \to s_0" /> is disallowed or branches to{' '}
                  <MathFormula tex="s_1" />. On a 3-state counterexample where every path eventually enters{' '}
                  <MathFormula tex="p" />-forever, yet at <MathFormula tex="s_0" /> one branch delays entering{' '}
                  <MathFormula tex="p" />-forever via a path that visits <MathFormula tex="\neg p" /> once more before
                  stabilizing, <code>AF AG p</code> requires a frontier where <em>all</em> branches below a node satisfy{' '}
                  <code>AG p</code>, which fails when delay-loops can peel off forever before stabilizing!
                </li>
                <li>
                  <strong>Why TLA+ chooses Linear Time:</strong> Distributed protocol correctness (safety + fairness-based
                  liveness + refinement) naturally lives in linear time, because real systems don’t execute branching
                  trees—they produce a single trace at runtime, and <code>Impl ⇒ Spec</code> is trace inclusion!
                </li>
              </ul>
              <Callout kind="research" title="Complexity Trade-off: CTL O(|S|·|φ|) vs. LTL PSPACE">
                Explicit-state CTL model checking runs in linear time <MathFormula tex="O((|S|+|N|)\cdot|\varphi|)" />,
                whereas LTL model checking is PSPACE-complete in formula size <MathFormula tex="|\varphi|" /> (compiling{' '}
                <MathFormula tex="\neg \varphi" /> into a Büchi automaton of size <MathFormula tex="2^{O(|\varphi|)}" />).
                In practice <MathFormula tex="|\varphi|" /> is tiny (3–10 operators), while <MathFormula tex="|S|" /> is
                billions of states—so both are dominated by state-space explosion.
              </Callout>
            </>
          ),
          terms: ['Computation Tree Logic (CTL)', 'Path Quantifiers (A, E)'],
          references: [
            {
              label: 'Design and Synthesis of Synchronization Skeletons using Branching Time Temporal Logic',
              authors: 'Clarke, E. M. & Emerson, E. A.',
              venue: 'Workshop on Logic of Programs, LNCS 131, pp. 52–71',
              year: 1981,
            },
            {
              label: '“Sometimes” and “Not Never” Revisited: On Branching versus Linear Time Temporal Logic',
              authors: 'Emerson, E. A. & Halpern, J. Y.',
              venue: 'Journal of the ACM (JACM), 33(1), pp. 151–178',
              year: 1986,
            },
          ],
        },
        {
          id: 'check-ltl-vs-ctl',
          title: 'Diagnostic Check: LTL Idioms & CTL Branching',
          subtitle: 'Predict → Observe → Explain',
          tag: 'Retrieval Check · Section 2.1.2',
          fragments: 0,
          takeaway:
            '□◇P means P recurs infinitely often (no permanent stop), ◇□P means P stabilizes forever, and AG EF ready requires CTL’s branching quantifier E.',
          visual: (
            <CheckQuestion
              scenario="A consensus cluster wants two properties: (1) 'The cluster never gets stuck permanently without a reset option' (from every reachable state, some execution path reaches ready), and (2) 'Heartbeat messages never stop permanently—they keep arriving again and again forever.'"
              prompt="Which temporal formulas correctly express Property (1) and Property (2)?"
              options={[
                {
                  id: 'a',
                  label: '(1) LTL □◇ready, and (2) LTL ◇□heartbeat',
                  detail: '□◇ guarantees a path exists at every step; ◇□ ensures heartbeats recur.',
                },
                {
                  id: 'b',
                  label: '(1) CTL AF AG ready, and (2) LTL □heartbeat',
                  detail: 'AF AG says every path enters ready forever; □heartbeat requires heartbeat at every single cycle.',
                },
                {
                  id: 'c',
                  label: '(1) CTL AG EF ready, and (2) LTL □◇heartbeat',
                  detail: 'AG EF captures "always possible to reach ready" (existential branch), while □◇ captures "infinitely often."',
                },
                {
                  id: 'd',
                  label: '(1) LTL ◇ready, and (2) CTL EG heartbeat',
                  detail: '◇ready ensures one reset from the initial state; EG ensures heartbeats along one branch.',
                },
              ]}
              correctId="c"
              explanation="Property (1) asks whether from EVERY reachable state (AG), THERE EXISTS a path (EF) that reaches ready—an inherently branching-time requirement expressible in CTL as AG EF ready, NOT in LTL! Property (2) asks for recurrence along executions ('for all future points, eventually another heartbeat arrives'), which is LTL □◇heartbeat (whereas ◇□heartbeat would mean heartbeats stabilize to TRUE continuously without ever turning off)."
            />
          ),
          notes: (
            <>
              <p>
                Notice why Option A swaps <MathFormula tex="\square\lozenge" /> and <MathFormula tex="\lozenge\square" />:
                remember <code>□◇</code> = "always, eventually again" (recurrence), while <code>◇□</code> =
                "eventually, always from then on" (stability).
              </p>
            </>
          ),
        },
      ],
    },
  ],
};
