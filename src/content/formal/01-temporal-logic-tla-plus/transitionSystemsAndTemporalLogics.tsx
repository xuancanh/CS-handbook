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
      <circle cx="88" cy="122" r="32" fill="var(--ok-soft)" stroke="var(--ok)" strokeWidth="2" />
      <text x="88" y="118" textAnchor="middle" fontSize="10.4" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
        s0 ∈ I
      </text>
      <text x="88" y="133" textAnchor="middle" fontSize="9.2" fontFamily="var(--font-mono)" fill="var(--ok)">
        x=0, y=0
      </text>

      {/* s1 */}
      <circle cx="220" cy="86" r="30" fill="var(--accent-soft)" stroke="var(--accent)" strokeWidth="1.7" />
      <text x="220" y="83" textAnchor="middle" fontSize="10.6" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
        s1
      </text>
      <text x="220" y="98" textAnchor="middle" fontSize="9.2" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        x=1, y=0
      </text>

      {/* s2 */}
      <circle cx="220" cy="166" r="30" fill="var(--teal-soft)" stroke="var(--teal)" strokeWidth="1.7" />
      <text x="220" y="163" textAnchor="middle" fontSize="10.6" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
        s2
      </text>
      <text x="220" y="178" textAnchor="middle" fontSize="9.2" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        x=0, y=1
      </text>

      {/* s3 (Rare Bug State) */}
      <circle cx="384" cy="122" r="34" fill="var(--danger-soft)" stroke="var(--danger)" strokeWidth="2" />
      <text x="384" y="117" textAnchor="middle" fontSize="10.2" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--danger)">
        s3: Bug
      </text>
      <text x="384" y="133" textAnchor="middle" fontSize="9.2" fontFamily="var(--font-mono)" fill="var(--danger)">
        x=1, y=1
      </text>

      {/* Transitions */}
      <line x1="120" y1="112" x2="186" y2="92" stroke="var(--accent)" strokeWidth="1.8" markerEnd="url(#ts-arr)" />
      <line x1="120" y1="132" x2="186" y2="156" stroke="var(--accent)" strokeWidth="1.8" markerEnd="url(#ts-arr)" />
      <line x1="250" y1="92" x2="346" y2="114" stroke="var(--danger)" strokeWidth="1.8" markerEnd="url(#ts-arr-danger)" />
      <path d="M 250 166 Q 312 162 348 136" fill="none" stroke="var(--accent)" strokeWidth="1.6" markerEnd="url(#ts-arr)" />
      <path d="M 220 136 L 220 118" fill="none" stroke="var(--ok)" strokeWidth="1.5" strokeDasharray="3 3" markerEnd="url(#ts-arr-ok)" />

      <text x="148" y="92" fontSize="9" fontFamily="var(--font-mono)" fill="var(--text-muted)">A</text>
      <text x="148" y="158" fontSize="9" fontFamily="var(--font-mono)" fill="var(--text-muted)">B</text>
      <text x="298" y="93" fontSize="9" fontFamily="var(--font-mono)" fill="var(--danger)">race!</text>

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
      <text x="508" y="87" fontSize="10.2" fontWeight="700" fill="var(--ok)">
        Unit Test Trace σ₁ (Passes ✓)
      </text>
      <text x="508" y="106" fontSize="10" fontFamily="var(--font-mono)" fill="var(--text)">
        s0 → s2 → s1 → s0 → s2 → …
      </text>

      {/* Adversarial interleaving path */}
      <rect x="494" y="134" width="294" height="58" rx="7" fill="var(--danger-soft)" stroke="var(--danger-border)" />
      <text x="508" y="154" fontSize="10.2" fontWeight="700" fill="var(--danger)">
        Rare Interleaving σ₂ (Fails ✗)
      </text>
      <text x="508" y="172" fontSize="10" fontFamily="var(--font-mono)" fill="var(--text)">
        s0 → s1 → s3  (breaks invariant!)
      </text>
      <text x="508" y="185" fontSize="9" fill="var(--text-muted)">
        Exhaustive search finds s3 automatically
      </text>
    </svg>
  );
}

function TrafficLightBridgeSvg() {
  return (
    <svg
      viewBox="0 0 820 226"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 820, margin: '0 auto' }}
      role="img"
      aria-label="Comparison between a stuck-red traffic light that passes the single-state safety invariant and a working cycling traffic light that satisfies both safety and eventual-green liveness"
    >
      <defs>
        <marker id="tl-arr-warn" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--warn)" />
        </marker>
        <marker id="tl-arr-ok" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--ok)" />
        </marker>
      </defs>

      {/* Top Row: Stuck Red Intersection */}
      <rect x="14" y="10" width="792" height="96" rx="10" fill="var(--bg-elevated)" stroke="var(--warn)" strokeWidth="1.5" />
      <text x="30" y="31" fontSize="11.4" fontWeight="700" fill="var(--warn)">
        Trace A (Broken: Stuck Red Forever) — Passes Ch 1 Invariant, Fails Temporal Liveness!
      </text>

      {[
        { x: 34, txt: 's0: R / R' },
        { x: 168, txt: 's1: R / R' },
        { x: 302, txt: 's2: R / R' },
        { x: 436, txt: 's3: R / R' },
      ].map((st, idx, arr) => (
        <g key={st.txt}>
          <rect
            x={st.x}
            y="46"
            width="102"
            height="34"
            rx="6"
            fill="var(--warn-soft)"
            stroke="var(--warn)"
            strokeWidth="1.5"
          />
          <text x={st.x + 51} y="67" textAnchor="middle" fontSize="10" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
            {st.txt}
          </text>
          {idx < arr.length - 1 && (
            <line
              x1={st.x + 102}
              y1="63"
              x2={arr[idx + 1].x - 4}
              y2="63"
              stroke="var(--warn)"
              strokeWidth="1.7"
              markerEnd="url(#tl-arr-warn)"
            />
          )}
        </g>
      ))}
      <text x="556" y="60" fontSize="9.8" fontWeight="700" fill="var(--ok)">
        □¬(NS=G ∧ EW=G): TRUE ✓
      </text>
      <text x="556" y="76" fontSize="9.8" fontWeight="700" fill="var(--danger)">
        ◇(NS=G): FALSE ✗ (cars starve!)
      </text>
      <text x="30" y="96" fontSize="9.4" fill="var(--text-muted)">
        R = Red, Y = Yellow, G = Green for North–South (NS) / East–West (EW). Every single snapshot is safe, yet no car ever moves.
      </text>

      {/* Bottom Row: Working Cycling Light */}
      <rect x="14" y="118" width="792" height="98" rx="10" fill="var(--bg-elevated)" stroke="var(--ok)" strokeWidth="1.5" />
      <text x="30" y="139" fontSize="11.4" fontWeight="700" fill="var(--ok)">
        Trace B (Working: Fair Cycle) — Passes Single-State Safety AND Eventual-Green Liveness!
      </text>

      {[
        { x: 34, txt: 's0: R / R', active: false },
        { x: 168, txt: 's1: G / R', active: true },
        { x: 302, txt: 's2: Y / R', active: false },
        { x: 436, txt: 's3: R / G', active: true },
      ].map((st, idx, arr) => (
        <g key={`b-${st.txt}`}>
          <rect
            x={st.x}
            y="154"
            width="102"
            height="34"
            rx="6"
            fill={st.active ? 'var(--ok-soft)' : 'var(--bg-subtle)'}
            stroke={st.active ? 'var(--ok)' : 'var(--border-strong)'}
            strokeWidth="1.6"
          />
          <text
            x={st.x + 51}
            y="175"
            textAnchor="middle"
            fontSize="10"
            fontWeight="700"
            fontFamily="var(--font-mono)"
            fill={st.active ? 'var(--ok)' : 'var(--text)'}
          >
            {st.txt}
          </text>
          {idx < arr.length - 1 && (
            <line
              x1={st.x + 102}
              y1="171"
              x2={arr[idx + 1].x - 4}
              y2="171"
              stroke="var(--ok)"
              strokeWidth="1.7"
              markerEnd="url(#tl-arr-ok)"
            />
          )}
        </g>
      ))}
      <text x="556" y="168" fontSize="9.8" fontWeight="700" fill="var(--ok)">
        □¬(NS=G ∧ EW=G): TRUE ✓
      </text>
      <text x="556" y="184" fontSize="9.8" fontWeight="700" fill="var(--ok)">
        ◇(NS=G) ∧ ◇(EW=G): TRUE ✓
      </text>
      <text x="30" y="205" fontSize="9.4" fill="var(--text-muted)">
        Temporal logic inspects the whole sequence σ = s0 → s1 → s2 → s3 → … so it can require progress across steps.
      </text>
    </svg>
  );
}

function SafetyVsLivenessSvg() {
  return (
    <svg
      viewBox="0 0 820 220"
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
      <text x="30" y="31" fontSize="11.4" fontWeight="700" fill="var(--danger)">
        Safety Violation (&quot;Nothing Bad Ever Happens&quot;) — Refuted by a FINITE Prefix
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
            width="112"
            height="34"
            rx="6"
            fill={n.bad ? 'var(--danger-soft)' : 'var(--bg-subtle)'}
            stroke={n.bad ? 'var(--danger)' : 'var(--border-strong)'}
            strokeWidth={n.bad ? 2 : 1.4}
          />
          <text
            x={n.x + 56}
            y="66"
            textAnchor="middle"
            fontSize="9.4"
            fontWeight="700"
            fontFamily="var(--font-mono)"
            fill={n.bad ? 'var(--danger)' : 'var(--text)'}
          >
            {n.label}
          </text>
          {idx < arr.length - 1 && (
            <line
              x1={n.x + 112}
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
      <text x="574" y="60" fontSize="10.1" fontWeight="600" fill="var(--danger)">
        Irreversible! No future suffix
      </text>
      <text x="574" y="75" fontSize="10.1" fill="var(--text-secondary)">
        can ever repair s3 once reached.
      </text>

      {/* Bottom: Liveness Counterexample (Infinite Lasso) */}
      <rect x="14" y="108" width="792" height="102" rx="10" fill="var(--bg-elevated)" stroke="var(--warn)" strokeWidth="1.5" />
      <text x="30" y="129" fontSize="11.4" fontWeight="700" fill="var(--warn)">
        Liveness Violation (&quot;Something Good Eventually Happens&quot;) — Needs an INFINITE Lasso (Stem + Cycle)
      </text>

      <rect x="34" y="146" width="98" height="34" rx="6" fill="var(--bg-subtle)" stroke="var(--border-strong)" strokeWidth="1.4" />
      <text x="83" y="167" textAnchor="middle" fontSize="9.8" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
        s0: Init
      </text>
      <line x1="132" y1="163" x2="168" y2="163" stroke="var(--warn)" strokeWidth="1.8" markerEnd="url(#sl-arr-w)" />

      <rect x="174" y="146" width="116" height="34" rx="6" fill="var(--warn-soft)" stroke="var(--warn)" strokeWidth="1.8" />
      <text x="232" y="167" textAnchor="middle" fontSize="9.8" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
        s1: Waiting
      </text>
      <line x1="290" y1="163" x2="328" y2="163" stroke="var(--warn)" strokeWidth="1.8" markerEnd="url(#sl-arr-w)" />

      <rect x="334" y="146" width="128" height="34" rx="6" fill="var(--warn-soft)" stroke="var(--warn)" strokeWidth="1.8" />
      <text x="398" y="167" textAnchor="middle" fontSize="9.8" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
        s2: Rival Acts
      </text>

      {/* Cycle return arrow cleanly BELOW the boxes */}
      <path d="M 398 180 Q 315 204 236 183" fill="none" stroke="var(--warn)" strokeWidth="1.9" markerEnd="url(#sl-arr-w)" />
      <text x="484" y="160" fontSize="10.2" fontWeight="600" fill="var(--warn)">
        Infinite loop (s1 → s2)^ω!
      </text>
      <text x="484" y="176" fontSize="10" fill="var(--text-secondary)">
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
      op: '○ P  (Next / X P)',
      desc: 'P holds at the very NEXT state s₁',
      states: ['¬P', 'P', '¬P', '¬P', '¬P'],
      tone: 'accent' as const,
    },
    {
      op: 'P U Q  (P Until Q)',
      desc: 'Q holds eventually; P holds strictly before',
      states: ['P', 'P', 'P', 'Q', '·'],
      tone: 'teal' as const,
    },
    {
      op: 'P ↝ Q  (Leads-To)',
      desc: 'Whenever P holds, Q follows later',
      states: ['P', '¬Q', 'Q', 'P', 'Q'],
      tone: 'purple' as const,
    },
    {
      op: '□◇ P  (Infinitely Often)',
      desc: 'P recurs forever (never stops for good)',
      states: ['P', '¬P', 'P', '¬P', 'P'],
      tone: 'purple' as const,
    },
    {
      op: '◇□ P  (Eventually Forever)',
      desc: 'Stabilizes: after finite k, P stays true',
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
      viewBox="0 0 820 294"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 820, margin: '0 auto' }}
      role="img"
      aria-label="Linear Temporal Logic operators Always, Eventually, Next, Until, Leads-To, Infinitely Often, and Eventually Forever depicted along discrete state timelines"
    >
      <rect x="14" y="8" width="792" height="278" rx="10" fill="var(--bg-elevated)" stroke="var(--border-strong)" strokeWidth="1.5" />
      <text x="30" y="30" fontSize="11.4" fontWeight="700" fill="var(--text)">
        Linear Temporal Logic (LTL) Semantics along Infinite Trace σ = s₀ → s₁ → s₂ → s₃ → s₄ → …
      </text>

      {rows.map((row, rIdx) => {
        const y = 46 + rIdx * 33;
        const c = toneColors[row.tone];
        return (
          <g key={row.op}>
            <text x="30" y={y + 18} fontSize="10.4" fontWeight="700" fontFamily="var(--font-mono)" fill={c.stroke}>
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
                    fontSize="9.4"
                    fontWeight="700"
                    fontFamily="var(--font-mono)"
                    fill={active ? c.stroke : 'var(--text-muted)'}
                  >
                    {st}
                  </text>
                </g>
              );
            })}
            <text x="536" y={y + 18} fontSize="9.6" fill="var(--text-secondary)">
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
      <text x="30" y="33" fontSize="11.6" fontWeight="700" fill="var(--accent)">
        A. Linear Time (LTL): Set of Individual Traces
      </text>
      <text x="30" y="50" fontSize="9.6" fill="var(--text-muted)">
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
      <text x="30" y="199" fontSize="9.4" fill="var(--text-secondary)">
        Cannot say: &quot;from any state, a reset branch STILL exists&quot;
      </text>

      {/* Right: CTL (Branching Computation Tree) */}
      <rect x="418" y="10" width="388" height="198" rx="10" fill="var(--bg-elevated)" stroke="var(--purple)" strokeWidth="1.6" />
      <text x="434" y="33" fontSize="11.6" fontWeight="700" fill="var(--purple)">
        B. Branching Time (CTL): Computation Tree + A / E
      </text>
      <text x="434" y="50" fontSize="9.6" fill="var(--text-muted)">
        Quantifies at EVERY branching node: A (all paths) vs. E (some path)
      </text>

      {/* Root s0 */}
      <circle cx="482" cy="122" r="20" fill="var(--purple-soft)" stroke="var(--purple)" strokeWidth="1.8" />
      <text x="482" y="126" textAnchor="middle" fontSize="10.4" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
        s0
      </text>

      {/* Branch 1: s1 */}
      <line x1="500" y1="112" x2="556" y2="86" stroke="var(--accent)" strokeWidth="1.7" markerEnd="url(#ctl-arr)" />
      <circle cx="578" cy="80" r="19" fill="var(--bg-subtle)" stroke="var(--border-strong)" strokeWidth="1.5" />
      <text x="578" y="84" textAnchor="middle" fontSize="10.2" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
        s1
      </text>

      {/* Branch 1 children */}
      <line x1="597" y1="74" x2="660" y2="66" stroke="var(--ok)" strokeWidth="1.7" markerEnd="url(#ctl-arr-ok)" />
      <rect x="668" y="53" width="120" height="26" rx="6" fill="var(--ok-soft)" stroke="var(--ok)" strokeWidth="1.6" />
      <text x="728" y="70" textAnchor="middle" fontSize="9.4" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--ok)">
        reset ✓ (EF)
      </text>

      <line x1="596" y1="86" x2="660" y2="104" stroke="var(--accent)" strokeWidth="1.6" markerEnd="url(#ctl-arr)" />
      <rect x="668" y="92" width="120" height="26" rx="6" fill="var(--bg-subtle)" stroke="var(--border-strong)" />
      <text x="728" y="109" textAnchor="middle" fontSize="9.2" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        work loop (EG)
      </text>

      {/* Branch 2: s2 */}
      <line x1="500" y1="132" x2="556" y2="156" stroke="var(--accent)" strokeWidth="1.7" markerEnd="url(#ctl-arr)" />
      <circle cx="578" cy="162" r="19" fill="var(--bg-subtle)" stroke="var(--border-strong)" strokeWidth="1.5" />
      <text x="578" y="166" textAnchor="middle" fontSize="10.2" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
        s2
      </text>

      <line x1="597" y1="162" x2="660" y2="162" stroke="var(--ok)" strokeWidth="1.7" markerEnd="url(#ctl-arr-ok)" />
      <rect x="668" y="149" width="120" height="26" rx="6" fill="var(--ok-soft)" stroke="var(--ok)" strokeWidth="1.6" />
      <text x="728" y="166" textAnchor="middle" fontSize="9.4" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--ok)">
        reset ✓ (EF)
      </text>

      <text x="434" y="199" fontSize="9.4" fontWeight="600" fill="var(--purple)">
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
    'Formalize programs as state-transition systems (S, I, N), bridge Chapter 1 single-state invariants to infinite behaviors, decompose specifications into Safety and Liveness (Alpern–Schneider), and master Linear Temporal Logic (LTL) vs. Computation Tree Logic (CTL).',
  status: 'ready',
  sections: [
    {
      id: 'state-transition-safety-liveness',
      number: '2.1.1',
      title: 'State-Transition Systems, Behaviors & Safety vs. Liveness',
      depth: 'concept',
      summary:
        'Why exhaustive state-space exploration catches rare interleavings that testing misses, why single-state invariants cannot express progress, and how every temporal specification splits cleanly into Safety and Liveness.',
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
          title: 'State-Transition Systems & Temporal Vocabulary Primer',
          subtitle: 'Extending Chapter 1’s (S, S₀, →) transition systems into infinite behaviors σ for concurrent software',
          tag: 'Concept · On-Ramp & Primer',
          fragments: 2,
          takeaway:
            'A program’s formal semantics is a state-transition system (S, I, N) whose executions are infinite behaviors σ; model checking inspects every reachable path rather than sampling a few tests.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
              <TransitionSystemSvg />
              <div className="lab-grid-2">
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box">
                    <div className="panel-box-title">1. From Ch 1 to (S, I, N)</div>
                    <p style={{ margin: 0, fontSize: '0.81rem', color: 'var(--text-secondary)' }}>
                      In Chapter 1, you modeled a system as states <MathFormula tex="S" />, initial states{' '}
                      <MathFormula tex="S_0" />, and edges <MathFormula tex="\to" />, then checked single-state
                      invariants. Here we adopt standard Temporal Logic of Actions Plus (TLA+) notation:{' '}
                      <MathFormula tex="(S, I, N)" />, where <MathFormula tex="s \in S" /> assigns every variable a
                      value, <MathFormula tex="I \subseteq S" /> is the set of starting states, and{' '}
                      <MathFormula tex="N \subseteq S \times S" /> lists every legal atomic step{' '}
                      <MathFormula tex="(s, s') \in N" />.
                    </p>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--accent-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--accent)' }}>
                      2. Plain-English Vocabulary Primer
                    </div>
                    <div className="kv-list" style={{ fontSize: '0.79rem' }}>
                      <div>
                        <strong>Behavior (infinite trace <MathFormula tex="\sigma" />):</strong> One full execution{' '}
                        <MathFormula tex="s_0 \to s_1 \to s_2 \to \dots" /> starting in <MathFormula tex="I" />.
                      </div>
                      <div>
                        <strong>Prefix:</strong> The finite opening segment <MathFormula tex="s_0 \dots s_k" /> up to
                        step <MathFormula tex="k" />.
                      </div>
                      <div>
                        <strong>Suffix:</strong> The remaining infinite tail <MathFormula tex="s_k \to s_{k+1} \to \dots" />{' '}
                        from step <MathFormula tex="k" /> onward.
                      </div>
                      <div>
                        <strong>Safety vs. Liveness:</strong> Safety says <em>&quot;nothing bad ever happens&quot;</em>;
                        Liveness says <em>&quot;something good eventually happens.&quot;</em>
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
                Distributed protocols and concurrent algorithms rarely fail on the everyday happy path. They fail when
                a network packet arrives late, a node crashes mid-Remote Procedure Call (RPC), and an Operating System
                (OS) scheduler pauses one thread between two lines of code. Because those rare schedules multiply
                exponentially with thread and node count, unit tests can run cleanly for months and still miss a fatal
                race sitting three steps away in the state graph, just like state <MathFormula tex="s_3" /> in Panel A
                above.
              </p>
              <p>
                Modeling the design as a mathematical tuple <MathFormula tex="(S, I, N)" />—the exact same idea as
                Chapter 1&apos;s <MathFormula tex="(S, S_0, \to)" /> transition systems, just renamed to match the
                TLA+ literature—lets us replace hopeful sampling with exhaustive reasoning. Instead of asking
                &quot;did my three tests pass?&quot;, we ask whether <em>every</em> infinite behavior{' '}
                <MathFormula tex="\sigma" /> in Panel B obeys our specification.
              </p>
              <Callout kind="invariant" title="Terminating Programs Become Infinite via Stuttering">
                Even if a program finishes and halts at state <MathFormula tex="s_k" />, temporal logic keeps every
                behavior infinite by appending silent self-loops{' '}
                <MathFormula tex="s_k \to s_k \to s_k \to \dots" />. In Temporal Logic of Actions Plus (TLA+), these
                no-op steps are called <strong>stuttering steps</strong>, and they let a single framework analyze both
                halting algorithms and forever-running servers.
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
          id: 'from-single-state-invariants-to-temporal-behaviors',
          title: 'Why Single-State Invariants Aren’t Enough: A Worked Trace',
          subtitle: 'Bridging Chapter 1 invariants to temporal operators □ (Always) and ◇ (Eventually)',
          tag: 'Concept · Worked Bridge',
          fragments: 2,
          takeaway:
            'A single-state invariant checks each snapshot in isolation—so a stuck traffic light or deadlocked lock passes it! Temporal logic adds □ and ◇ to reason across an entire sequence of states.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
              <TrafficLightBridgeSvg />
              <div className="lab-grid-2">
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box">
                    <div className="panel-box-title">1. What Ch 1 Invariants Can Check</div>
                    <p style={{ margin: 0, fontSize: '0.81rem', color: 'var(--text-secondary)' }}>
                      In Chapter 1, an invariant <MathFormula tex="\text{Inv}(s)" /> is a boolean test on{' '}
                      <em>one state at a time</em>—for instance, &quot;North–South and East–West are never both
                      green&quot; (<MathFormula tex="\neg(\text{NS}=G \land \text{EW}=G)" />) or &quot;two threads are
                      never both in the critical section&quot;. Temporal logic writes &quot;holds at every state&quot;
                      with the box operator <MathFormula tex="\square" /> (<strong>Always</strong>).
                    </p>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--ok-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--ok)' }}>
                      2. Why Progress Needs Temporal Time
                    </div>
                    <p style={{ margin: 0, fontSize: '0.81rem', color: 'var(--text-secondary)' }}>
                      Look at Trace A above: the lights stay Red forever, so every snapshot safely satisfies{' '}
                      <MathFormula tex="\neg(\text{NS}=G \land \text{EW}=G)" />—yet the intersection is useless! No
                      single-state predicate can demand &quot;a waiting car <em>eventually</em> gets a green
                      light&quot; (or &quot;a thread waiting for a lock eventually enters&quot;). For that we need the
                      diamond operator <MathFormula tex="\lozenge" /> (<strong>Eventually</strong>) across future
                      steps.
                    </p>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                If you finished Chapter 1 wondering why computer scientists needed a whole new logic beyond ordinary
                invariants, the traffic light above is the shortest honest answer. Imagine testing a two-way
                intersection controller whose safety rule is simple: never show green to North–South (NS) and East–West
                (EW) at the same time. If a bug freezes both signals on Red forever (Trace A), every single snapshot
                looks completely legal to a Chapter 1 invariant checker.
              </p>
              <p>
                The exact same failure happens with a distributed lock or two-process mutex. A lock that rejects every
                request forever never lets two clients inside at once, so mutual exclusion holds vacuously while real
                users hang indefinitely. Comparing Trace A and Trace B makes the missing dimension obvious: we need
                operators that quantify <em>across time along an execution trace</em>.
              </p>
              <p>
                Writing <MathFormula tex="\square P" /> (&quot;always <MathFormula tex="P" />&quot;) lifts a
                single-state invariant across every state in <MathFormula tex="\sigma" />, while{' '}
                <MathFormula tex="\lozenge Q" /> (&quot;eventually <MathFormula tex="Q" />&quot;) promises that{' '}
                <MathFormula tex="Q" /> turns true at some finite future step—not necessarily right now, and not
                forever, just at least once ahead. Section 2.1.2 will give you the complete temporal toolkit built on
                top of these two symbols.
              </p>
            </>
          ),
          terms: ['Safety Property', 'Liveness Property'],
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
                        <strong style={{ color: 'var(--danger)' }}>Safety:</strong> &quot;Nothing bad ever happens&quot;
                        (mutual exclusion, type safety, no split-brain commits). If violated, a{' '}
                        <strong>finite prefix</strong> <MathFormula tex="s_0 \dots s_k" /> witnesses the bad state
                        permanently.
                      </div>
                      <div>
                        <strong style={{ color: 'var(--warn)' }}>Liveness:</strong> &quot;Something good eventually
                        happens&quot; (termination, lock acquisition, message delivery). Any finite prefix can still
                        be rescued later—only an <strong>infinite lasso</strong> (a stem leading into a cycle) refutes
                        it!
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
                        note: 'Here σ[0..k] is the finite prefix up to step k. In topology over infinite traces, Safety properties are closed sets: once broken, no suffix can repair them.',
                      },
                      {
                        label: 'Liveness as Density',
                        tex: '\\forall \\text{ finite prefix } \\alpha,\\; \\exists \\beta \\text{ infinite}:\\; \\alpha \\cdot \\beta \\in P_{\\text{live}}',
                        note: 'Concatenation α · β means every finite prefix α can still be extended by some infinite suffix β into a valid trace (dense sets).',
                      },
                      {
                        label: 'Decomposition Law',
                        tex: '\\forall P \\subseteq S^\\omega:\\quad P = P_{\\text{safe}} \\cap P_{\\text{live}}',
                        note: 'S^ω denotes all infinite state sequences over S. Every specification P decomposes into the conjunction of a Safety property and a Liveness property.',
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
                Leslie Lamport coined the intuitive distinction between <em>Safety</em> and <em>Liveness</em> in 1977,
                and Bowen Alpern and Fred Schneider proved in 1985 that those two classes aren&apos;t just convenient
                labels—they mathematically partition every possible specification over infinite traces{' '}
                <MathFormula tex="S^\omega" />. Notice the visual contrast in the diagram above: a Safety bug ends
                abruptly at a bad snapshot like <MathFormula tex="s_3" /> (&quot;two leaders elected&quot;), whereas a
                Liveness bug never hits a single illegal state—instead it gets trapped in a finite stem plus an infinite
                cycle (<MathFormula tex="(s_1 \to s_2)^\omega" />), commonly called a <strong>lasso</strong>.
              </p>
              <p>
                One famous interview trap trips up even experienced engineers: &quot;every request receives a response
                within 50 ms&quot; (or within 10 steps) feels like progress, so people call it Liveness. In fact, it is
                strictly <strong>Safety</strong>! As soon as step 11 passes without a reply, that finite prefix has
                already broken the contract permanently. True Liveness drops the deadline and only promises an eventual
                response at some unbounded future step.
              </p>
              <p>
                That distinction also explains why Safety checking is far cheaper computationally. Verifying a Safety
                invariant only requires exploring reachable states via Breadth-First Search (BFS), halting the moment
                a bad state appears. Checking Liveness requires searching the state graph for infinite cycles—using
                Strongly Connected Components (SCCs)—under explicit fairness assumptions so trivial stuttering loops
                don&apos;t trigger false alarms.
              </p>
              <Callout kind="pitfall" title="Trivial Specs Satisfy Safety by Doing Nothing">
                Just like the stuck-red traffic light on the previous slide, a system that deadlocks in its initial
                state <MathFormula tex="s_0" /> never reaches a bad state, so it vacuously satisfies every Safety
                invariant. Real specifications always pair Safety (&quot;never two leaders&quot;) with Liveness
                (&quot;eventually a leader is elected&quot;).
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
                  label: 'Eventual lock acquisition (Liveness) is violated; 20-step Service-Level Agreement (SLA) is still safe',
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
                Whenever you classify a requirement on an exam or in a design review, apply a one-question litmus
                test: <em>&quot;Could the execution continue after this finite log and still satisfy the rule?&quot;</em>{' '}
                For the bounded 100-step deadline, the answer at step 10,000 is a flat <strong>no</strong>—no future
                event can turn back the clock, so bounded latency is Safety and is already violated.
              </p>
              <p>
                For unbounded eventual acquisition, the answer is <strong>yes</strong>: Client C might acquire the lock
                at step 10,001 and redeem the entire trace. That is why a single finite trace log from production can
                prove a Safety bug beyond doubt, whereas proving a Liveness bug requires finding a repeating cycle
                that starves Client C forever.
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
        'Master temporal modalities (□, ◇, ○, U, ↝) over infinite traces in LTL, contrast them with branching-time path quantifiers (A, E, AG, AF, EF, EG) in CTL, and identify what each logic can and cannot express.',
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
          title: 'Linear Temporal Logic (LTL): □, ◇, ○, U & Leads-To (↝)',
          subtitle: 'Reasoning about infinite linear paths σ = s₀ → s₁ → s₂ → … without explicit timestamps',
          tag: 'Mechanism · Linear Time',
          fragments: 2,
          takeaway:
            'LTL evaluates formulas along single infinite paths: □ (Always), ◇ (Eventually), ○ (Next), U (Until), and the responsiveness idiom P ↝ Q ≡ □(P ⇒ ◇Q).',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
              <LtlOperatorsTimelineSvg />
              <div className="lab-grid-2">
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box">
                    <div className="panel-box-title">1. Core LTL Operators (Pnueli 1977)</div>
                    <p style={{ margin: '0 0 0.4rem', fontSize: '0.78rem', color: 'var(--text-muted)' }}>
                      Let <MathFormula tex="P, Q" /> be state formulas evaluated along trace{' '}
                      <MathFormula tex="\sigma = s_0 \to s_1 \to s_2 \to \dots" />:
                    </p>
                    <div className="kv-list" style={{ fontSize: '0.79rem' }}>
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
                        <MathFormula tex="\bigcirc P" /> (<code>X P</code>, Next): <MathFormula tex="P" /> holds at the
                        immediate next state <MathFormula tex="s_1" />.
                      </div>
                      <div>
                        <MathFormula tex="P \;\mathcal{U}\; Q" /> (Until): <MathFormula tex="\lozenge Q" /> holds at
                        some <MathFormula tex="s_k" /> and <MathFormula tex="P" /> holds at every{' '}
                        <MathFormula tex="s_i" /> with <MathFormula tex="0 \le i < k" />.
                      </div>
                    </div>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--purple-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--purple)' }}>
                      2. Nesting Idioms: Response, Recurrence &amp; Stability
                    </div>
                    <div className="kv-list" style={{ fontSize: '0.79rem' }}>
                      <div>
                        <strong>Leads-To (<MathFormula tex="P \leadsto Q" />):</strong>{' '}
                        <MathFormula tex="\square(P \Rightarrow \lozenge Q)" /> — every time <MathFormula tex="P" />{' '}
                        occurs, <MathFormula tex="Q" /> must eventually follow (e.g.,{' '}
                        <code>req ↝ ack</code>: every request gets acknowledged).
                      </div>
                      <div>
                        <strong>Infinitely Often (<MathFormula tex="\square\lozenge P" />):</strong> For every step{' '}
                        <MathFormula tex="k" />, there is a later <MathFormula tex="j \ge k" /> where{' '}
                        <MathFormula tex="P" /> holds (e.g., a blinking light keeps turning green).
                      </div>
                      <div>
                        <strong>Eventually Forever (<MathFormula tex="\lozenge\square P" />):</strong> After some finite
                        prefix ending at <MathFormula tex="k" />, <MathFormula tex="P" /> holds at every{' '}
                        <MathFormula tex="j \ge k" /> (e.g., consensus stabilizes to one permanent leader).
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
                the 1996 Turing Award) by borrowing modal operators from philosophy and applying them to program
                executions. Instead of littering formulas with explicit clock variables like <MathFormula tex="t_1 < t_2" />,
                every LTL operator shifts your viewpoint forward along the trace <MathFormula tex="\sigma" />:
                <code>□</code> checks every suffix, <code>◇</code> asks for at least one future suffix, <code>○</code>{' '}
                steps forward by exactly one transition, and <code>U</code> holds an invariant <MathFormula tex="P" />{' '}
                until a milestone <MathFormula tex="Q" /> arrives.
              </p>
              <p>
                Notice how dramatically operator order changes meaning when you nest <code>□</code> and <code>◇</code>.
                <MathFormula tex="\lozenge\square P" /> (&quot;eventually forever&quot;) is strictly stronger than{' '}
                <MathFormula tex="\square\lozenge P" /> (&quot;infinitely often&quot;): if a property stays true
                forever starting at step <MathFormula tex="k" />, then it obviously keeps recurring forever. The
                reverse fails on a traffic light: a healthy light satisfies{' '}
                <MathFormula tex="\square\lozenge \text{green}" /> because it turns green again and again, yet it does{' '}
                <em>not</em> satisfy <MathFormula tex="\lozenge\square \text{green}" /> because it never gets stuck on
                green forever!
              </p>
              <Callout kind="invariant" title="Temporal De Morgan Dualities">
                Just like ordinary quantifiers <MathFormula tex="\forall" /> and <MathFormula tex="\exists" /> from
                Chapter 1, temporal modalities flip cleanly under negation: <MathFormula tex="\neg \square P \equiv \lozenge \neg P" />{' '}
                (&quot;not always P&quot; means &quot;eventually not P&quot;),{' '}
                <MathFormula tex="\neg \lozenge P \equiv \square \neg P" /> (&quot;never P&quot; means &quot;always
                not P&quot;), and <MathFormula tex="\neg (\square\lozenge P) \equiv \lozenge\square \neg P" />{' '}
                (&quot;stops happening infinitely often&quot; means &quot;eventually stays false forever&quot;).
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
          subtitle: 'Checking Safety □¬(cs₀ ∧ cs₁) and Leads-To (req₀ ↝ cs₀) across a concrete 5-state trace',
          tag: 'Mechanism · Trace Semantics',
          fragments: 0,
          takeaway:
            'Safety □Inv checks every state independently; Leads-To P ↝ Q pairs each state where P holds with a downstream witness state where Q holds.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.65rem' }}>
              <div className="panel-box" style={{ padding: '0.55rem 0.85rem', background: 'var(--bg-subtle)' }}>
                <p style={{ margin: 0, fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                  <strong>Variable legend:</strong> Two processes (<code>P0</code>, <code>P1</code>) share one{' '}
                  <code>lock</code> (<code>free</code>, <code>P0</code>, or <code>P1</code>). Program counters{' '}
                  <code>pc0, pc1 ∈ &#123;idle, try, cs&#125;</code> track each process. Shorthand:{' '}
                  <code>req0</code> means <code>pc0 = try</code> (requesting entry), and <code>cs0</code> /{' '}
                  <code>cs1</code> mean <code>pc0 = cs</code> / <code>pc1 = cs</code> (inside the critical section).
                </p>
              </div>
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
            </div>
          ),
          notes: (
            <>
              <p>
                Step through the five states above to watch how LTL evaluates a formula suffix by suffix along one
                concrete trace <MathFormula tex="\sigma" />. The safety formula{' '}
                <MathFormula tex="\square\neg(cs_0 \land cs_1)" /> is checked locally at every state: because{' '}
                <code>pc0</code> and <code>pc1</code> are never both equal to <code>cs</code> in any snapshot from{' '}
                <MathFormula tex="s_0" /> through <MathFormula tex="s_4" />, mutual exclusion holds cleanly so far.
              </p>
              <p>
                Now compare that to the responsiveness formula{' '}
                <MathFormula tex="req_0 \leadsto cs_0 \;\equiv\; \square(req_0 \Rightarrow \lozenge cs_0)" />. At{' '}
                <MathFormula tex="s_0" />, <code>req0</code> is false, so the implication{' '}
                <MathFormula tex="req_0 \Rightarrow \lozenge cs_0" /> is <em>vacuously true</em> (just like in Chapter
                1, a false antecedent makes <MathFormula tex="P \Rightarrow Q" /> true automatically). At{' '}
                <MathFormula tex="s_1" />, however, <code>P0</code> moves to <code>try</code>, flipping{' '}
                <code>req0</code> to true and opening a promise that <MathFormula tex="cs_0" /> must hold at some state{' '}
                <MathFormula tex="s_j" /> with <MathFormula tex="j \ge 1" />.
              </p>
              <p>
                Notice that the scheduler lets <code>P1</code> go first at <MathFormula tex="s_2" /> and release at{' '}
                <MathFormula tex="s_3" />—neither step violates safety or breaks Liveness, because{' '}
                <MathFormula tex="req_0 \leadsto cs_0" /> sets no deadline on how long <code>P0</code> may wait.
                Finally, when <code>P0</code> enters the critical section at <MathFormula tex="s_4" />, that single
                witness state simultaneously discharges all three open obligations from <MathFormula tex="s_1" />,{' '}
                <MathFormula tex="s_2" />, and <MathFormula tex="s_3" />. If instead the system had looped forever
                between <MathFormula tex="s_2" /> and <MathFormula tex="s_3" />, the promise would stay unpaid forever
                and <MathFormula tex="req_0 \leadsto cs_0" /> would fail.
              </p>
            </>
          ),
        },
        {
          id: 'ctl-branching-time-path-quantifiers',
          title: 'Computation Tree Logic (CTL): Branching Time & Path Quantifiers',
          subtitle: 'Every quantifier–operator pair (AG, AF, EF, EG) and why LTL and CTL are incomparable',
          tag: 'Mechanism · Branching Time',
          fragments: 2,
          takeaway:
            'CTL pairs path quantifiers A (all paths) and E (some path) directly with every temporal operator (AG, AF, EF, EG); neither LTL nor CTL subsumes the other.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
              <CtlVsLtlTreeSvg />
              <div className="lab-grid-2">
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box">
                    <div className="panel-box-title">1. CTL Quantifiers &amp; Core Pairs (Clarke–Emerson 1981)</div>
                    <p style={{ margin: '0 0 0.4rem', fontSize: '0.79rem', color: 'var(--text-secondary)' }}>
                      At any state <MathFormula tex="s" />, <strong>CTL</strong> unwinds future choices into a tree and
                      attaches <code>A</code> (<strong>All</strong> paths) or <code>E</code> (<strong>Exists</strong>{' '}
                      some path) to every temporal operator (<code>G</code> = Globally/Always, <code>F</code> =
                      Finally/Eventually):
                    </p>
                    <div className="kv-list" style={{ fontSize: '0.78rem' }}>
                      <div>
                        <code>AG p</code>: On ALL paths, <code>p</code> holds everywhere (same as LTL{' '}
                        <MathFormula tex="\square p" />).
                      </div>
                      <div>
                        <code>AF p</code>: On ALL paths, <code>p</code> eventually holds (inevitability).
                      </div>
                      <div>
                        <code>EF p</code>: On SOME path, <code>p</code> eventually holds (reachability).
                      </div>
                      <div>
                        <code>EG p</code>: On SOME path, <code>p</code> holds forever (e.g., an infinite work loop).
                      </div>
                      <div>
                        <code>AG EF reset</code>: From every reachable state, a path back to <code>reset</code> exists.
                      </div>
                    </div>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--purple-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--purple)' }}>
                      2. LTL vs. CTL Incomparability (Emerson–Halpern 1986)
                    </div>
                    <div className="kv-list" style={{ fontSize: '0.79rem' }}>
                      <div>
                        <strong>CTL can, LTL cannot:</strong> <code>AG EF reset</code> (&quot;you never enter a point of
                        no return&quot;). LTL evaluates one trace at a time, so it lacks CTL&apos;s existential{' '}
                        <code>E</code> quantifier over alternative branches!
                      </div>
                      <div>
                        <strong>LTL can, CTL cannot:</strong> <MathFormula tex="\lozenge\square p" /> (<code>FG p</code>
                        , &quot;eventually stabilizes to <code>p</code>&quot;) and fairness constraints like{' '}
                        <MathFormula tex="\square\lozenge \text{en} \Rightarrow \square\lozenge \text{act}" />. In CTL,{' '}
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
                One of the most famous surprises in formal verification is that <strong>LTL and CTL are incomparable</strong>:
                neither logic can express everything the other can. Compare the two panels above. In Panel A, LTL
                treats a system as a flat bag of independent linear traces and implicitly asks whether a formula holds
                on <em>every</em> trace. In Panel B, CTL unwinds the system into a branching tree from{' '}
                <MathFormula tex="s_0" />, letting you mix &quot;for all paths&quot; (<code>A</code>) and &quot;there
                exists a path&quot; (<code>E</code>) at any node—for instance, asking whether a system keeps an escape
                hatch open via <code>AG EF reset</code>, or whether a background loop can keep running forever via{' '}
                <code>EG work</code>.
              </p>
              <p>
                On the flip side, CTL forbids nesting temporal operators without inserting a fresh path quantifier in
                between, so it cannot directly write LTL&apos;s stabilization idiom{' '}
                <MathFormula tex="\lozenge\square p" /> (<code>FG p</code>). You might guess CTL&apos;s{' '}
                <code>AF AG p</code> means the same thing, yet it is strictly stronger: <code>AF AG p</code> demands
                that every path reaches a node where <em>all</em> futures stay inside <code>p</code> forever, whereas
                <code>FG p</code> allows a path to keep having a risky <code>¬p</code> branch available so long as the
                particular trace you follow eventually stops taking it.
              </p>
              <p>
                So why does TLA+ choose linear time rather than branching time? Distributed protocols do not run a
                branching tree in production—each real cluster produces one concrete sequence of events, and refining
                an implementation against a specification (<code>Impl ⇒ Spec</code>) translates cleanly into asking
                whether every implementation trace is also an allowed specification trace.
              </p>
              <Callout kind="research" title="Complexity Trade-off: CTL Linear Time vs. LTL PSPACE">
                Explicit-state CTL model checking runs in linear time <MathFormula tex="O((|S|+|N|)\cdot|\varphi|)" />,
                whereas LTL model checking is <strong>PSPACE-complete</strong> (requiring polynomial space in the
                formula length <MathFormula tex="|\varphi|" /> to build an equivalent Büchi automaton of size{' '}
                <MathFormula tex="2^{O(|\varphi|)}" />). In practice <MathFormula tex="|\varphi|" /> is tiny (3–10
                operators) while <MathFormula tex="|S|" /> can reach billions of states, so both tools are dominated by
                state-space explosion rather than formula length.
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
                Notice how two common pitfalls show up in Option A. First, it tries to use LTL for Property (1), yet
                saying &quot;a recovery path <em>still exists</em> from every state&quot; requires quantifying over
                alternative future branches with CTL&apos;s <code>AG EF</code>—LTL can only make statements about each
                individual trace in isolation.
              </p>
              <p>
                Second, Option A swaps the nested modalities: read <code>□◇</code> aloud from left to right as
                &quot;always, eventually again&quot; (recurrence, which fits periodic heartbeats), and read{' '}
                <code>◇□</code> as &quot;eventually, always from then on&quot; (stabilization, which would demand
                heartbeats stay permanently stuck true).
              </p>
            </>
          ),
        },
      ],
    },
  ],
};
