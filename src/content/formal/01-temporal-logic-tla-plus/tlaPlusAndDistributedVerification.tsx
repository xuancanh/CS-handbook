import type { Topic } from '@/types/content';
import { Callout } from '@/components/Callout';
import {
  CheckQuestion,
  CodeWalkthrough,
  Derivation,
  Fragment,
  MathFormula,
} from '@/primitives';
import { TlaStateMachineLab } from './labs/TlaStateMachineLab';

function StutteringRefinementSvg() {
  const cols = [
    { cx: 112, conc: 'c0: (idle, v=0)', abs: 's0: v = 0', stutter: false },
    { cx: 308, conc: 'c1: (prep, v=0)', abs: 's0: v = 0', stutter: true },
    { cx: 504, conc: 'c2: (wal, v=0)', abs: 's0: v = 0', stutter: true },
    { cx: 700, conc: 'c3: (commit, v=1)', abs: 's1: v = 1', stutter: false },
  ];

  return (
    <svg
      viewBox="0 0 820 210"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 820, margin: '0 auto' }}
      role="img"
      aria-label="Refinement mapping from concrete 4-step implementation trace to abstract TLA+ specification showing stuttering steps where abstract state remains unchanged"
    >
      <defs>
        <marker id="st-arr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--accent)" />
        </marker>
        <marker id="st-arr-ok" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--ok)" />
        </marker>
        <marker id="st-arr-p" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--purple)" />
        </marker>
      </defs>

      <rect x="14" y="8" width="792" height="194" rx="10" fill="var(--bg-elevated)" stroke="var(--border-strong)" strokeWidth="1.5" />
      <text x="30" y="30" fontSize="11.5" fontWeight="700" fill="var(--text)">
        Refinement Mapping h(c) = c.v: Concrete Steps Map to Abstract [Next]_v (Next ∨ v&apos; = v)
      </text>

      <text x="30" y="64" fontSize="10" fontWeight="700" fill="var(--ok)">Abstract</text>
      <text x="30" y="77" fontSize="9.5" fill="var(--text-muted)">Spec</text>
      <text x="30" y="154" fontSize="10" fontWeight="700" fill="var(--accent)">Concrete</text>
      <text x="30" y="167" fontSize="9.5" fill="var(--text-muted)">Impl</text>

      {cols.map((col, idx) => (
        <g key={col.conc}>
          {/* Abstract box */}
          <rect
            x={col.cx - 54}
            y="46"
            width="108"
            height="36"
            rx="6"
            fill={col.stutter ? 'var(--warn-soft)' : 'var(--ok-soft)'}
            stroke={col.stutter ? 'var(--warn)' : 'var(--ok)'}
            strokeWidth="1.6"
          />
          <text x={col.cx} y="68" textAnchor="middle" fontSize="10.2" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
            {col.abs}
          </text>

          {/* Refinement arrow h up */}
          <line
            x1={col.cx}
            y1="138"
            x2={col.cx}
            y2="86"
            stroke="var(--purple)"
            strokeWidth="1.5"
            strokeDasharray="3 3"
            markerEnd="url(#st-arr-p)"
          />
          <text x={col.cx + 8} y="116" fontSize="9.2" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--purple)">
            h
          </text>

          {/* Concrete box */}
          <rect
            x={col.cx - 64}
            y="140"
            width="128"
            height="38"
            rx="6"
            fill="var(--accent-soft)"
            stroke="var(--accent)"
            strokeWidth="1.6"
          />
          <text x={col.cx} y="163" textAnchor="middle" fontSize="10" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
            {col.conc}
          </text>

          {/* Horizontal arrows */}
          {idx < cols.length - 1 && (
            <>
              <line
                x1={col.cx + 56}
                y1="64"
                x2={cols[idx + 1].cx - 58}
                y2="64"
                stroke={cols[idx + 1].stutter ? 'var(--warn)' : 'var(--ok)'}
                strokeWidth="1.8"
                markerEnd="url(#st-arr-ok)"
              />
              <text
                x={(col.cx + cols[idx + 1].cx) / 2}
                y="56"
                textAnchor="middle"
                fontSize="8.8"
                fontWeight="700"
                fontFamily="var(--font-mono)"
                fill={cols[idx + 1].stutter ? 'var(--warn)' : 'var(--ok)'}
              >
                {cols[idx + 1].stutter ? 'v\'=v (stutter)' : 'Next (v\'=1)'}
              </text>

              <line
                x1={col.cx + 66}
                y1="159"
                x2={cols[idx + 1].cx - 68}
                y2="159"
                stroke="var(--accent)"
                strokeWidth="1.8"
                markerEnd="url(#st-arr)"
              />
            </>
          )}
        </g>
      ))}
    </svg>
  );
}

function WeakVsStrongFairnessSvg() {
  return (
    <svg
      viewBox="0 0 820 208"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 820, margin: '0 auto' }}
      role="img"
      aria-label="Comparison between Weak Fairness requiring continuous enablement versus Strong Fairness requiring infinitely often enablement"
    >
      {/* Left: Weak Fairness */}
      <rect x="14" y="10" width="388" height="188" rx="10" fill="var(--bg-elevated)" stroke="var(--accent)" strokeWidth="1.6" />
      <text x="30" y="33" fontSize="11.8" fontWeight="700" fill="var(--accent)">
        A. Weak Fairness (WF): ◇□ ENABLED⟨A⟩ → □◇⟨A⟩
      </text>
      <text x="30" y="50" fontSize="9.8" fill="var(--text-muted)">
        Fires A if A stays CONTINUOUSLY enabled without interruption
      </text>

      {[
        { x: 34, txt: 'EN=F', ok: false },
        { x: 104, txt: 'EN=T', ok: true },
        { x: 174, txt: 'EN=T', ok: true },
        { x: 244, txt: 'EN=T', ok: true },
        { x: 314, txt: 'A FIRES!', ok: true },
      ].map((cell) => (
        <g key={cell.x}>
          <rect
            x={cell.x}
            y="68"
            width="62"
            height="34"
            rx="5"
            fill={cell.txt === 'A FIRES!' ? 'var(--ok-soft)' : cell.ok ? 'var(--accent-soft)' : 'var(--bg-subtle)'}
            stroke={cell.txt === 'A FIRES!' ? 'var(--ok)' : cell.ok ? 'var(--accent)' : 'var(--border-strong)'}
            strokeWidth="1.5"
          />
          <text x={cell.x + 31} y="89" textAnchor="middle" fontSize="9.8" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
            {cell.txt}
          </text>
        </g>
      ))}

      <rect x="30" y="122" width="356" height="60" rx="7" fill="var(--warn-soft)" stroke="var(--warn-border)" />
      <text x="44" y="143" fontSize="10.2" fontWeight="700" fill="var(--warn)">
        Where WF Fails: Contended Lock (T ↔ F ↔ T ↔ F)
      </text>
      <text x="44" y="160" fontSize="9.6" fill="var(--text-secondary)">
        If a rival steals and releases the lock repeatedly, ENABLED⟨A⟩
      </text>
      <text x="44" y="174" fontSize="9.6" fill="var(--text-secondary)">
        keeps dropping to F—so ◇□ ENABLED⟨A⟩ is FALSE and A can starve!
      </text>

      {/* Right: Strong Fairness */}
      <rect x="418" y="10" width="388" height="188" rx="10" fill="var(--bg-elevated)" stroke="var(--ok)" strokeWidth="1.6" />
      <text x="434" y="33" fontSize="11.8" fontWeight="700" fill="var(--ok)">
        B. Strong Fairness (SF): □◇ ENABLED⟨A⟩ → □◇⟨A⟩
      </text>
      <text x="434" y="50" fontSize="9.8" fill="var(--text-muted)">
        Fires A even if ENABLED⟨A⟩ flickers TRUE infinitely often
      </text>

      {[
        { x: 438, txt: 'EN=T', ok: true },
        { x: 508, txt: 'EN=F', ok: false },
        { x: 578, txt: 'EN=T', ok: true },
        { x: 648, txt: 'EN=F', ok: false },
        { x: 718, txt: 'A FIRES!', ok: true },
      ].map((cell) => (
        <g key={cell.x}>
          <rect
            x={cell.x}
            y="68"
            width="62"
            height="34"
            rx="5"
            fill={cell.txt === 'A FIRES!' ? 'var(--ok-soft)' : cell.ok ? 'var(--accent-soft)' : 'var(--bg-subtle)'}
            stroke={cell.txt === 'A FIRES!' ? 'var(--ok)' : cell.ok ? 'var(--accent)' : 'var(--border-strong)'}
            strokeWidth="1.5"
          />
          <text x={cell.x + 31} y="89" textAnchor="middle" fontSize="9.8" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
            {cell.txt}
          </text>
        </g>
      ))}

      <rect x="434" y="122" width="356" height="60" rx="7" fill="var(--ok-soft)" stroke="var(--ok-border)" />
      <text x="448" y="143" fontSize="10.2" fontWeight="700" fill="var(--ok)">
        Strictly Stronger: SF(A) ⇒ WF(A)
      </text>
      <text x="448" y="160" fontSize="9.6" fill="var(--text-secondary)">
        Use WF for uncontended local steps (always enabled until taken);
      </text>
      <text x="448" y="174" fontSize="9.6" fill="var(--text-secondary)">
        use SF for contended mutexes, channels, or scheduler arbitration.
      </text>
    </svg>
  );
}

function RaftFigure8Svg() {
  const panels = [
    {
      x: 14,
      title: '1. Term 2 → Term 3',
      tone: 'accent' as const,
      rows: [
        'S1 (Leader T2): [1, 2]',
        'S2 (Follower):  [1, 2]',
        'S3 (Follower):  [1]',
        'S5 (Leader T3): [1, 3]',
      ],
      note: 'S1 crashes before S3 gets [2]; S5 appends [3] in Term 3.',
    },
    {
      x: 284,
      title: '2. Term 4 (Trap State!)',
      tone: 'warn' as const,
      rows: [
        'S1 (Leader T4): [1, 2]',
        'S2 (Follower):  [1, 2]',
        'S3 (Follower):  [1, 2] ← majority!',
        'S5 (Offline):   [1, 3]',
      ],
      note: 'Entry [2] is on majority {S1,S2,S3}, NOT yet committed if T4!',
    },
    {
      x: 554,
      title: '3. Term 5 (If [2] Committed!)',
      tone: 'danger' as const,
      rows: [
        'S1 (Crashed):   [1, 2]',
        'S3 (Follower):  [1, 3] ← overwritten!',
        'S4 (Follower):  [1, 3]',
        'S5 (Leader T5): [1, 3]',
      ],
      note: 'S5 wins {S3,S4,S5} (Term 3 > Term 2) and overwrites [2]!',
    },
  ];

  const toneMap = {
    accent: { stroke: 'var(--accent)', bg: 'var(--accent-soft)' },
    warn: { stroke: 'var(--warn)', bg: 'var(--warn-soft)' },
    danger: { stroke: 'var(--danger)', bg: 'var(--danger-soft)' },
  };

  return (
    <svg
      viewBox="0 0 820 202"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 820, margin: '0 auto' }}
      role="img"
      aria-label="Raft Figure 8 subtle safety bug caught by TLA+ specification showing how committing an entry from an older term by majority count allows a future leader to overwrite it"
    >
      {panels.map((p) => {
        const c = toneMap[p.tone];
        return (
          <g key={p.title}>
            <rect x={p.x} y="10" width="252" height="182" rx="10" fill="var(--bg-elevated)" stroke={c.stroke} strokeWidth="1.6" />
            <rect x={p.x + 12} y="22" width="228" height="24" rx="5" fill={c.bg} />
            <text x={p.x + 22} y="38" fontSize="11" fontWeight="700" fill={c.stroke}>
              {p.title}
            </text>
            {p.rows.map((r, idx) => (
              <text
                key={r}
                x={p.x + 18}
                y={68 + idx * 22}
                fontSize="9.8"
                fontWeight="600"
                fontFamily="var(--font-mono)"
                fill="var(--text)"
              >
                {r}
              </text>
            ))}
            <line x1={p.x + 14} y1="150" x2={p.x + 238} y2="150" stroke="var(--border)" />
            <text x={p.x + 14} y="168" fontSize="9.2" fill="var(--text-secondary)">
              {p.note.slice(0, 40)}
            </text>
            <text x={p.x + 14} y="182" fontSize="9.2" fill="var(--text-secondary)">
              {p.note.slice(40)}
            </text>
          </g>
        );
      })}
    </svg>
  );
}

export const tlaPlusAndDistributedVerificationTopic: Topic = {
  id: 'tla-plus-and-distributed-verification',
  number: '1.2',
  title: 'TLA+, Fairness, Stuttering & Production Verification',
  summary:
    'Write Temporal Logic of Actions Plus (TLA+) specifications (Init, Next, Spec), master stuttering invariance and Weak/Strong Fairness, trace TLC model-checker internals, and see how TLA+ catches real Raft, AWS, and Azure Cosmos DB bugs.',
  status: 'ready',
  sections: [
    {
      id: 'tla-plus-init-next-stuttering',
      number: '1.2.1',
      title: 'TLA+ Specifications: Init, Next, Stuttering & Spec',
      depth: 'mechanism',
      summary:
        'Encode transition systems as boolean predicates over unprimed and primed variables, and understand why stuttering brackets [Next]_vars are essential for refinement.',
      prerequisites: ['Section 1.1.2 (Linear Temporal Logic & Computation Tree Logic)'],
      terms: [
        'Temporal Logic of Actions Plus (TLA+)',
        'Action Predicate (x vs. x\')',
        'UNCHANGED',
        'Stuttering Invariance',
        'Refinement Mapping',
      ],
      slides: [
        {
          id: 'tla-plus-actions-primed-variables',
          title: 'Temporal Logic of Actions Plus (TLA+): Init, Next & Spec',
          subtitle: 'Replacing imperative loops with mathematical predicates over current (x) and next (x\') states',
          tag: 'Mechanism · TLA+ Language',
          fragments: 2,
          takeaway:
            'In TLA+, Init is a state predicate over x, Next is an action predicate relating x and x\', UNCHANGED preserves omitted variables, and Spec == Init ∧ □[Next]_vars.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.8rem' }}>
              <div className="lab-grid-2">
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box">
                    <div className="panel-box-title">1. Canonical TLA+ Module (2-Process Lock)</div>
                    <pre
                      style={{
                        margin: 0,
                        padding: '0.6rem 0.7rem',
                        borderRadius: 6,
                        background: 'var(--bg-code)',
                        fontSize: '0.76rem',
                        lineHeight: 1.5,
                        overflowX: 'auto',
                      }}
                    >
                      <code>{`---- MODULE TwoProcMutex ----
VARIABLES pc, lock
vars == <<pc, lock>>

Init ==
  /\\ pc = [i \\in {0, 1} |-> "idle"]
  /\\ lock = "free"

Request(i) ==
  /\\ pc[i] = "idle"
  /\\ pc' = [pc EXCEPT ![i] = "try"]
  /\\ UNCHANGED lock

Enter(i) ==
  /\\ pc[i] = "try" /\\ lock = "free"
  /\\ lock' = i
  /\\ pc' = [pc EXCEPT ![i] = "cs"]

Next == \\E i \\in {0, 1} : Request(i) \\/ Enter(i)
Spec == Init /\\ [][Next]_vars
====`}</code>
                    </pre>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <CodeWalkthrough
                    title="2. Action Semantics as a Relation (s, s')"
                    filename="tla_relation.py"
                    language="python"
                    code={`def init(s):
    return s["pc"] == ("idle", "idle") and s["lock"] == "free"

def enter(s, s_next, i):
    # Guard (unprimed) + Effect (primed)
    if s["pc"][i] != "try" or s["lock"] != "free":
        return False
    expected_pc = list(s["pc"])
    expected_pc[i] = "cs"
    return s_next["lock"] == i and s_next["pc"] == tuple(expected_pc)

def next_rel(s, s_next):
    return any(enter(s, s_next, i) for i in (0, 1))`}
                    steps={[
                      {
                        title: '1. Init Picks Starting States',
                        lines: [1, 2],
                        tag: 'State Predicate',
                        explanation:
                          'Init uses only unprimed variables (s). Any state valuation satisfying Init belongs to I ⊆ S.',
                      },
                      {
                        title: '2. Actions Relate (s, s_next)',
                        lines: [4, 5, 6, 7],
                        tag: 'Guard + Primed',
                        explanation:
                          'An action like Enter(i) is a boolean formula over unprimed vars (guards) and primed vars (next-state constraints)—NOT an assignment!',
                      },
                      {
                        title: '3. Explicit UNCHANGED Discipline',
                        lines: [8, 9, 10],
                        tag: 'Frame Condition',
                        explanation:
                          'Every variable not constrained by a prime (like lock in Request) MUST use UNCHANGED; otherwise TLA+ lets it take ANY arbitrary value!',
                      },
                      {
                        title: '4. Disjunction Over Nondeterminism',
                        lines: [12, 13],
                        tag: 'Next Relation',
                        explanation:
                          'Existential quantification \\E i \\in {0,1} models nondeterministic interleaving across processes.',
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
                In <strong>Temporal Logic of Actions Plus (TLA+)</strong> (Leslie Lamport, 1994/2002), there is no hidden
                program counter, no imperative assignment operator, and no implicit frame condition:
              </p>
              <ul>
                <li>
                  <code>x&apos; = x + 1</code> is a <strong>boolean equality</strong> between the old value of{' '}
                  <code>x</code> and its new value <code>x&apos;</code>—which is why ordering of conjuncts inside{' '}
                  <code>/\</code> does not matter!
                </li>
                <li>
                  <strong>Frame-condition trap:</strong> If an action mentions <code>pc&apos;</code> and forgets{' '}
                  <code>UNCHANGED lock</code>, then <code>lock&apos;</code> is completely unconstrained and can jump to
                  any garbage value in the universe! Always list every untouched variable in <code>UNCHANGED</code>.
                </li>
              </ul>
              <Callout kind="pitfall" title="TypeOK Is Not Enforced Automatically">
                TLA+ is untyped set theory (Zermelo–Fraenkel). Engineers write a <code>TypeOK</code> invariant (e.g.,{' '}
                <code>lock \in &#123;&quot;free&quot;, 0, 1&#125;</code>) and tell TLC to verify{' '}
                <code>[]TypeOK</code> so missing <code>UNCHANGED</code> clauses or bad domains fail immediately.
              </Callout>
            </>
          ),
          terms: ['Temporal Logic of Actions Plus (TLA+)', 'Action Predicate (x vs. x\')', 'UNCHANGED'],
          references: [
            {
              label: 'The Temporal Logic of Actions',
              authors: 'Lamport, L.',
              venue: 'ACM Transactions on Programming Languages and Systems (TOPLAS), 16(3), pp. 872–923',
              year: 1994,
            },
            {
              label: 'Specifying Systems: The TLA+ Language and Tools for Hardware and Software Engineers',
              authors: 'Lamport, L.',
              venue: 'Addison-Wesley',
              year: 2002,
            },
          ],
        },
        {
          id: 'stuttering-invariance-and-refinement',
          title: 'Stuttering Invariance: Why Spec Writes [][Next]_vars Instead of []Next',
          subtitle: 'Making high-level specifications compose cleanly with multi-step concrete implementations',
          tag: 'Mechanism · Refinement',
          fragments: 2,
          takeaway:
            'Writing □[Next]_vars ≡ □(Next ∨ vars\' = vars) makes specifications invariant to stuttering, so multi-step concrete implementations Impl cleanly satisfy Impl ⇒ Spec.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
              <StutteringRefinementSvg />
              <div className="lab-grid-2">
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box">
                    <div className="panel-box-title">1. Why Refinement Fails Without Stuttering</div>
                    <p style={{ margin: 0, fontSize: '0.82rem', color: 'var(--text-secondary)' }}>
                      Suppose an abstract Register spec does <code>v&apos; = 1</code> in 1 step, while a real database
                      takes 3 steps (<code>prep</code>, <code>Write-Ahead Log (WAL)</code>, <code>commit</code>) before
                      setting <code>v = 1</code>. Under <code>□Next</code>, the two internal steps where{' '}
                      <code>v = 0 → 0</code> would violate <code>Next</code>! With <code>□[Next]_v</code>, they are
                      legal <strong>stuttering steps</strong>.
                    </p>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <Derivation
                    title="2. Stuttering Bracket & Angle Bracket Algebra"
                    revealAllByDefault={false}
                    steps={[
                      {
                        label: 'Square Brackets (May Stutter)',
                        tex: '[A]_v \\;\\equiv\\; A \\lor (v\' = v)',
                        note: 'Permits action A OR leaving state tuple v completely unchanged (used in □[Next]_vars for Safety).',
                      },
                      {
                        label: 'Angle Brackets (Must Change State)',
                        tex: '\\langle A \\rangle_v \\;\\equiv\\; A \\land (v\' \\neq v)',
                        note: 'Requires action A to actually advance v (used in Fairness so an empty no-op cannot cheat!).',
                      },
                      {
                        label: 'Refinement as Implication',
                        tex: '\\text{Impl} \\;\\Rightarrow\\; \\text{Spec}[\\text{vars} \\leftarrow h(\\text{concrete\\_vars})]',
                        note: 'Because every TLA+ formula is stuttering-invariant, refinement is literally logical implication!',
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
                Stuttering invariance is Lamport’s signature design insight in TLA+. Why did classical LTL forbid{' '}
                <MathFormula tex="\bigcirc" /> (Next-time operator) inside TLA+? Because <MathFormula tex="\bigcirc P" />{' '}
                breaks under stuttering: if you insert one silent no-op step between <MathFormula tex="s_0" /> and{' '}
                <MathFormula tex="s_1" />, <MathFormula tex="\bigcirc P" /> suddenly tests the stuttering duplicate of{' '}
                <MathFormula tex="s_0" /> instead of <MathFormula tex="s_1" />!
              </p>
              <p>
                By banning bare <MathFormula tex="\bigcirc" /> and requiring every action in <MathFormula tex="\square" />{' '}
                to be wrapped in <code>[Next]_vars</code>, <strong>every valid TLA+ specification is automatically
                invariant to adding or removing finite stuttering steps</strong>.
              </p>
              <Callout kind="invariant" title="Angle Brackets ⟨A⟩_v Prevent 'Self-Loop Cheating'">
                Notice the subtle symmetry: Safety uses <code>[Next]_vars</code> (disjunction with{' '}
                <code>vars&apos; = vars</code>), while Liveness/Fairness uses <code>&lt;A&gt;_vars</code> (conjunction with{' '}
                <code>vars&apos; ≠ vars</code>). Otherwise, an action whose guard is true when <code>x&apos; = x</code>{' '}
                could pretend to satisfy fairness while doing nothing!
              </Callout>
            </>
          ),
          terms: ['Stuttering Invariance', 'Refinement Mapping'],
          references: [
            {
              label: 'The Existence of Refinement Mappings',
              authors: 'Abadi, M. & Lamport, L.',
              venue: 'Theoretical Computer Science, 82(2), pp. 253–284',
              year: 1991,
            },
            {
              label: 'The Temporal Logic of Actions',
              authors: 'Lamport, L.',
              venue: 'ACM TOPLAS, 16(3), pp. 872–923',
              year: 1994,
            },
          ],
        },
        {
          id: 'check-stuttering-refinement',
          title: 'Diagnostic Check: Stuttering Brackets & Refinement',
          subtitle: 'Predict → Observe → Explain',
          tag: 'Retrieval Check · Section 1.2.1',
          fragments: 0,
          takeaway:
            'Omitting [Next]_vars in favor of []Next breaks stuttering invariance, rejecting concrete implementations whose internal steps leave abstract variables unchanged.',
          visual: (
            <CheckQuestion
              scenario="An engineer writes an abstract 1-bit toggle spec: Spec == (b = 0) /\\ [](b' = 1 - b), forgetting the stuttering bracket [Next]_b. A concrete hardware implementation takes 2 clock cycles (fetch -> flip) to toggle b, producing the abstract projection b: 0 -> 0 -> 1 -> 1 -> 0."
              prompt="Why does the concrete trace FAIL to satisfy Spec as written, and what TLA+ change fixes it?"
              options={[
                {
                  id: 'a',
                  label: 'It fails because Init requires b = 1; changing Init to b \\in {0, 1} fixes it',
                  detail: 'The first state already satisfies b = 0, so Init is not the culprit.',
                },
                {
                  id: 'b',
                  label: 'It fails because [] requires Strong Fairness; adding SF_b(Next) fixes it',
                  detail: 'Adding fairness restricts valid traces further rather than permitting internal clock steps.',
                },
                {
                  id: 'c',
                  label: 'It fails because TLA+ prohibits primed variables inside []; using UNCHANGED b fixes it',
                  detail: 'TLA+ allows primed variables inside □[A]_v; UNCHANGED alone would freeze b forever.',
                },
                {
                  id: 'd',
                  label: 'It fails on the 0 -> 0 step since b\' = 1 - b requires 0 -> 1; writing [][b\' = 1 - b]_b allows stuttering',
                  detail: 'Square brackets [Next]_b == Next \\/ (b\' = b) explicitly admit internal steps where abstract b stays constant.',
                },
              ]}
              correctId="d"
              explanation="Without [Next]_b, [](b' = 1 - b) forces abstract variable b to flip on EVERY single step—forbidding 0 -> 0! Because a 2-cycle implementation leaves b unchanged during its internal 'fetch' cycle, refinement Impl => Spec fails until you write [][b' = 1 - b]_b."
            />
          ),
          notes: (
            <>
              <p>
                Notice that TLC will actually reject bare <code>[]Next</code> (without <code>_vars</code>) as an invalid
                non-stuttering-invariant temporal formula—enforcing Lamport’s discipline at syntax/semantic check time!
              </p>
            </>
          ),
        },
      ],
    },
    {
      id: 'fairness-and-tlc-internals',
      number: '1.2.2',
      title: 'Weak/Strong Fairness & Explicit-State Model Checking (TLC)',
      depth: 'internals',
      summary:
        'Contrast Weak Fairness (WF) and Strong Fairness (SF) for liveness proofs, and trace how the TLA+ Model Checker (TLC) executes parallel Breadth-First Search (BFS) and Tarjan Strongly Connected Components (SCCs).',
      prerequisites: ['Section 1.2.1 (TLA+ Init, Next, Stuttering & Spec)'],
      terms: [
        'Weak Fairness (WF)',
        'Strong Fairness (SF)',
        'TLA+ Model Checker (TLC)',
        'State Fingerprinting',
        'Tarjan SCC Liveness Check',
      ],
      slides: [
        {
          id: 'weak-vs-strong-fairness',
          title: 'Weak Fairness (WF) vs. Strong Fairness (SF): Enforcing Progress',
          subtitle: 'Why Init ∧ □[Next]_vars alone proves ZERO liveness—and when WF isn’t enough',
          tag: 'Internals · Fairness',
          fragments: 2,
          takeaway:
            'Because □[Next]_vars permits infinite stuttering, liveness requires fairness: WF_v(A) handles continuously enabled actions, while SF_v(A) handles contended actions that flicker enabled/disabled.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
              <WeakVsStrongFairnessSvg />
              <div className="lab-grid-2">
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box">
                    <div className="panel-box-title">1. Weak Fairness (WF_vars(A))</div>
                    <MathFormula
                      tex="\text{WF}_v(A) \;\equiv\; \lozenge\square\;\text{ENABLED}\langle A\rangle_v \;\Rightarrow\; \square\lozenge\;\langle A\rangle_v"
                      display
                    />
                    <p style={{ margin: 0, fontSize: '0.81rem', color: 'var(--text-secondary)' }}>
                      Equivalently: <MathFormula tex="\square\lozenge(\neg\text{ENABLED}\langle A\rangle_v \lor \langle A\rangle_v)" />.
                      An action cannot stay enabled forever without occurring. Perfect for uncontended local work (e.g., a
                      thread inside a critical section releasing its own lock).
                    </p>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--ok-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--ok)' }}>
                      2. Strong Fairness (SF_vars(A))
                    </div>
                    <MathFormula
                      tex="\text{SF}_v(A) \;\equiv\; \square\lozenge\;\text{ENABLED}\langle A\rangle_v \;\Rightarrow\; \square\lozenge\;\langle A\rangle_v"
                      display
                    />
                    <p style={{ margin: 0, fontSize: '0.81rem', color: 'var(--text-secondary)' }}>
                      Even if a rival keeps toggling <code>lock</code> between <code>free</code> and <code>P1</code>,{' '}
                      <code>P0_Enter</code> is enabled <em>infinitely often</em>—so <code>SF</code> forbids starving{' '}
                      <code>P0</code> forever! Always check machine closure so fairness doesn’t conflict with Safety.
                    </p>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                Why doesn’t TLA+ build fairness into <code>Spec == Init /\ [][Next]_vars</code> by default? Because
                different components need different fairness assumptions—and sometimes <em>intentional</em> crashes or
                packet drops have NO fairness at all!
              </p>
              <ul>
                <li>
                  <strong>Crash / Packet Loss actions:</strong> You NEVER put <code>WF</code> or <code>SF</code> on{' '}
                  <code>LoseMessage</code> or <code>CrashNode</code>—otherwise you would falsely assume nodes{' '}
                  <em>must</em> crash!
                </li>
                <li>
                  <strong>Machine-closure rule:</strong> Only apply <code>WF_vars(A)</code> or <code>SF_vars(A)</code>{' '}
                  to sub-actions of <code>Next</code> (actions that cannot violate Safety), so fairness never creates an
                  unrealizable spec that cheats by forcing an illegal transition.
                </li>
              </ul>
              <Callout kind="production" title="Scheduler Mapping: WF ≈ Fair Thread Run, SF ≈ Fair Lock Queue">
                In real systems, an OS scheduler giving every runnable thread CPU time corresponds to{' '}
                <strong>Weak Fairness</strong> on local progress. A fair ticket/MCS lock (Ch 3 of Concurrency) or
                round-robin arbiter corresponds to <strong>Strong Fairness</strong> on contended acquisition!
              </Callout>
            </>
          ),
          terms: ['Weak Fairness (WF)', 'Strong Fairness (SF)'],
          references: [
            {
              label: 'Specifying Systems (Chapter 8: Liveness and Fairness)',
              authors: 'Lamport, L.',
              venue: 'Addison-Wesley',
              year: 2002,
            },
          ],
        },
        {
          id: 'tlc-model-checker-internals',
          title: 'Inside the TLA+ Model Checker (TLC): BFS, Fingerprints & Tarjan SCCs',
          subtitle: 'How TLC explores millions of states on multi-core CPUs and catches finite + lasso counterexamples',
          tag: 'Internals · TLC Engine',
          fragments: 2,
          takeaway:
            'TLC checks Safety via multi-threaded Breadth-First Search (BFS) with 64-bit state fingerprints (giving shortest counterexamples), and checks Liveness via Tarjan Strongly Connected Component (SCC) tableau graphs.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.8rem' }}>
              <CodeWalkthrough
                title="Running TLC via Command-Line Interface (CLI) & Reading MC.cfg"
                filename="run_tlc.sh"
                language="bash"
                code={`# 1. MC.cfg: bound finite model parameters & list invariants/properties
cat <<'EOF' > MC.cfg
SPECIFICATION Spec
CONSTANTS Procs = {p1, p2, p3}
SYMMETRY Perms          \* Collapse p1/p2/p3 permutations (N! reduction)
INVARIANT TypeOK MutualExclusion
PROPERTY NoStarvation
EOF

# 2. Run multi-worker Breadth-First Search (BFS) + Liveness checker
java -XX:+UseParallelGC -cp tla2tools.jar tlc2.TLC -workers auto -config MC.cfg Mutex.tla

# 3. Typical Liveness Lasso Output (when fairness is missing):
# Error: Temporal properties were violated.
# State 1: <Initial predicate> ... pc = (p1 :> "idle" @@ p2 :> "idle")
# State 2: <Request(p1) line 12> ... pc = (p1 :> "try" @@ p2 :> "idle")
# State 3: Back to state 2: <Stuttering>  <-- Infinite lasso stem + cycle!`}
                steps={[
                  {
                    title: '1. Finite Model Instantiation (MC.cfg)',
                    lines: [2, 3, 4],
                    tag: 'Model Bounds',
                    explanation:
                      'TLC is an explicit-state model checker, so infinite sets (like Procs) must be instantiated to finite model values {p1, p2, p3} in MC.cfg.',
                  },
                  {
                    title: '2. Symmetry & View Reduction',
                    lines: [5],
                    tag: 'State Reduction',
                    explanation:
                      'SYMMETRY collapses isomorphic states (e.g., p1 in CS vs. p2 in CS) by canonicalizing permutations—cutting state space by up to N! (e.g., 6× for 3 nodes, 24× for 4).',
                  },
                  {
                    title: '3. Parallel BFS & 64-Bit Fingerprints',
                    lines: [6, 11],
                    tag: 'Safety Engine',
                    explanation:
                      'Workers expand states in parallel BFS order and hash each full state to a 64-bit Rabin fingerprint in a lock-free/partitioned fingerprint set (disk-backed above RAM), checking INVARIANT on every step.',
                  },
                  {
                    title: '4. Liveness SCC & Lasso Trace',
                    lines: [7, 13, 14, 15, 16, 17],
                    tag: 'Liveness Engine',
                    explanation:
                      'To check PROPERTY (temporal formulas), TLC builds the product state-tableau graph and runs Tarjan’s Strongly Connected Component (SCC) / nested Depth-First Search (DFS) to detect fair accepting cycles ("Back to state k").',
                  },
                ]}
              />
              <div className="lab-grid-2">
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box">
                    <div className="panel-box-title">1. Why 64-Bit Fingerprints Fit Billions of States</div>
                    <p style={{ margin: 0, fontSize: '0.81rem', color: 'var(--text-secondary)' }}>
                      Storing full nested TLA+ records for 100M states would exhaust RAM. TLC hashes each state to an
                      8-byte <strong>fingerprint</strong> (keeping only the BFS queue states in full), packing ~125M
                      visited states per GB of RAM—with collision probability &lt; <MathFormula tex="10^{-4}" /> around{' '}
                      <MathFormula tex="10^7" />–<MathFormula tex="10^8" /> states.
                    </p>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--warn-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--warn)' }}>
                      2. Why Liveness Checks Are Much Slower Than Safety
                    </div>
                    <p style={{ margin: 0, fontSize: '0.81rem', color: 'var(--text-secondary)' }}>
                      Safety checks evaluate a pure state predicate at discovery time in parallel BFS. Liveness checks
                      must track temporal tableau bits across transitions and run sequential Tarjan SCC detection on disk
                      (and note: <code>SYMMETRY</code> can be unsound for certain asymmetric liveness checks!).
                    </p>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                Understanding <strong>TLC (TLA+ Model Checker)</strong> internals (Yu, Manolios, Lamport 1999) turns you
                from someone guessing why TLC is slow into someone who tunes models effectively:
              </p>
              <ul>
                <li>
                  <strong>State-space explosion &amp; <code>VIEW</code>:</strong> If a protocol increments an unbounded{' '}
                  <code>seq_num</code> or <code>term</code>, BFS never terminates! Put a <code>CONSTRAINT</code> in{' '}
                  <code>MC.cfg</code> (e.g., <code>term &lt;= 3</code>) or use <code>VIEW</code> to project out
                  irrelevant history counters from the fingerprint.
                </li>
                <li>
                  <strong>Shortest counterexamples for free:</strong> Because TLC checks Safety in BFS order, the very
                  first bad state it prints is guaranteed to have the minimum possible number of steps from{' '}
                  <code>Init</code>—making debugging orders of magnitude easier than DFS!
                </li>
                <li>
                  <strong>Simulation mode (<code>-simulate</code>):</strong> When the full state space exceeds{' '}
                  <MathFormula tex="10^9" /> states, TLC’s random-walk simulation mode executes millions of deep traces
                  per minute—catching deep bugs that shallow BFS cannot reach yet.
                </li>
              </ul>
            </>
          ),
          terms: ['TLA+ Model Checker (TLC)', 'State Fingerprinting', 'Tarjan SCC Liveness Check'],
          references: [
            {
              label: 'Model Checking TLA+ Specifications',
              authors: 'Yu, Y., Manolios, P., & Lamport, L.',
              venue: 'Correct Hardware Design and Verification Methods (CHARME), LNCS 1703, pp. 54–66',
              year: 1999,
            },
          ],
        },
      ],
    },
    {
      id: 'production-tla-lab-and-sota',
      number: '1.2.3',
      title: 'Industrial Bug-Finding, Interactive Lab & SOTA Verification',
      depth: 'sota',
      summary:
        'Examine real bugs caught by TLA+ in AWS, Azure Cosmos DB, and Raft; explore State of the Art (SOTA) symbolic SMT model checking (Apalache), TLAPS proofs, and DST; and run the interactive TlaStateMachineLab.',
      prerequisites: ['Section 1.2.2 (Weak/Strong Fairness & TLC Internals)'],
      terms: [
        'Raft Figure 8 Commit Bug',
        'Apalache (Symbolic SMT)',
        'TLA+ Proof System (TLAPS)',
        'Deterministic Simulation Testing (DST)',
      ],
      slides: [
        {
          id: 'tla-plus-production-aws-cosmos-raft',
          title: 'TLA+ in Production: Amazon Web Services (AWS), Azure Cosmos DB & Raft',
          subtitle: 'Real 35-step replication races, consistency specifications, and consensus invariants caught before deployment',
          tag: 'SOTA · Industry Impact',
          fragments: 2,
          takeaway:
            'AWS, Microsoft Azure Cosmos DB, and Raft use TLA+ to uncover subtle multi-step crash/election bugs (up to 35 steps deep) that pass every unit and integration test.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
              <RaftFigure8Svg />
              <div className="lab-grid-2">
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box">
                    <div className="panel-box-title">1. AWS Case Study (Newcombe et al., CACM 2015)</div>
                    <p style={{ margin: 0, fontSize: '0.81rem', color: 'var(--text-secondary)' }}>
                      At <strong>Amazon Web Services (AWS)</strong>, engineers modeled <strong>Simple Storage Service (S3)</strong>,{' '}
                      <strong>DynamoDB</strong>, and <strong>Elastic Block Store (EBS)</strong> in TLA+. TLC uncovered
                      a <strong>35-step bug</strong> in DynamoDB’s replication protocol and subtle lock/lease races in
                      EBS and S3—requiring specific sequences of node crashes, retries, and stale messages that
                      survived exhaustive code reviews.
                    </p>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--purple-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--purple)' }}>
                      2. Azure Cosmos DB &amp; Raft Consensus Specs
                    </div>
                    <p style={{ margin: 0, fontSize: '0.81rem', color: 'var(--text-secondary)' }}>
                      <strong>Microsoft Azure Cosmos DB</strong> specified all 5 tunable consistency levels (Strong,
                      Bounded Staleness, Session, Consistent Prefix, Eventual) in TLA+ so client SDKs and storage
                      engines share an unambiguous oracle. Similarly, Diego Ongaro’s formal <strong>Raft TLA+ spec</strong>{' '}
                      proves why a leader must NEVER commit log entries from previous terms by counting replicas alone!
                    </p>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                Why did Amazon Web Services engineers say TLA+ paid for itself within two weeks? Because distributed
                protocols fail in the <em>gaps</em> between mental models:
              </p>
              <ul>
                <li>
                  <strong>The Raft Figure 8 rule (Ongaro &amp; Ousterhout 2014):</strong> As illustrated above, even if an
                  entry from Term 2 is replicated onto a majority <code>&#123;S1, S2, S3&#125;</code> during Term 4, if
                  S1 commits it directly and then crashes, S5 (elected in Term 5 using Term 3 &gt; Term 2) can overwrite
                  it! Raft fixes this by only committing entries from the <em>current term</em> via majority—older
                  entries commit indirectly once a current-term entry after them is committed.
                </li>
                <li>
                  <strong>MongoDB Raft replication:</strong> MongoDB’s storage engineering team formalized their pull-based
                  Raft replication and reconfiguration protocol in TLA+ (finding subtle rollback and stale-read bugs
                  during membership changes).
                </li>
              </ul>
              <Callout kind="production" title="Write the Spec Before the Code (and Keep It Small)">
                Effective industrial TLA+ specs are 100–400 lines long—not 10,000 lines mirroring C++/Rust boilerplate.
                Model the tricky state transitions (leases, terms, quorums, retries) at high abstraction so TLC explores
                3-node or 4-node clusters in seconds!
              </Callout>
            </>
          ),
          terms: ['Raft Figure 8 Commit Bug'],
          references: [
            {
              label: 'How Amazon Web Services Uses Formal Methods',
              authors: 'Newcombe, C., Rath, T., Zhang, F., Munteanu, B., Brooker, M., & Deardeuff, M.',
              venue: 'Communications of the ACM, 58(4), pp. 66–73',
              year: 2015,
            },
            {
              label: 'In Search of an Understandable Consensus Algorithm',
              authors: 'Ongaro, D. & Ousterhout, J.',
              venue: 'USENIX Annual Technical Conference (ATC), pp. 305–319',
              year: 2014,
            },
          ],
        },
        {
          id: 'sota-apalache-tlaps-dst',
          title: 'State of the Art (SOTA): Apalache Symbolic SMT, TLAPS & DST',
          subtitle: 'Scaling beyond explicit-state BFS limits with symbolic solvers, inductive proofs, and trace replay',
          tag: 'SOTA · 2024–2026 Frontier',
          fragments: 3,
          takeaway:
            'Modern verification bridges finite TLC checking with Apalache (symbolic SMT/Z3), TLAPS (unbounded-N inductive proofs), and Deterministic Simulation Testing (DST) trace validation.',
          visual: (
            <div className="lab-grid-3">
              <Fragment index={1} focusMode="highlight">
                <div className="panel-box">
                  <div className="panel-box-title">1. Apalache: Symbolic SMT</div>
                  <p style={{ margin: 0, fontSize: '0.81rem', color: 'var(--text-secondary)' }}>
                    <strong>Apalache</strong> (Konnov et al., OOPSLA 2019) adds optional Snowcat type annotations to TLA+
                    and compiles bounded executions and inductive invariants directly into{' '}
                    <strong>Satisfiability Modulo Theories (SMT)</strong> constraints solved by <code>Z3</code>—exploring
                    large data domains (64-bit IDs, big sets) without enumerating every element explicitly!
                  </p>
                </div>
              </Fragment>
              <Fragment index={2} focusMode="highlight">
                <div className="panel-box">
                  <div className="panel-box-title">2. TLAPS: Unbounded Proofs</div>
                  <p style={{ margin: 0, fontSize: '0.81rem', color: 'var(--text-secondary)' }}>
                    TLC checks finite bounds (e.g., 3 servers, 2 terms). The{' '}
                    <strong>TLA+ Proof System (TLAPS)</strong> verifies inductive invariants (<MathFormula tex="\text{Init} \Rightarrow \text{Ind}" />{' '}
                    and <MathFormula tex="\text{Ind} \land \text{Next} \Rightarrow \text{Ind}'" />) for{' '}
                    <em>arbitrary</em> <MathFormula tex="N" /> servers by dispatching obligations to Isabelle, Zenon, and
                    SMT backends.
                  </p>
                </div>
              </Fragment>
              <Fragment index={3} focusMode="highlight">
                <div className="panel-box" style={{ borderColor: 'var(--purple-border)' }}>
                  <div className="panel-box-title" style={{ color: 'var(--purple)' }}>
                    3. Trace Validation &amp; DST
                  </div>
                  <p style={{ margin: 0, fontSize: '0.81rem', color: 'var(--text-secondary)' }}>
                    A correct TLA+ spec doesn’t guarantee bug-free Rust/Go code! Modern teams pair{' '}
                    <strong>Deterministic Simulation Testing (DST)</strong> (FoundationDB, TigerBeetle, Antithesis) with{' '}
                    <strong>TLA+ trace validation</strong>—feeding real execution logs into TLC to verify every
                    production transition matches <code>Spec</code>!
                  </p>
                </div>
              </Fragment>
            </div>
          ),
          notes: (
            <>
              <p>
                Look at how Chapters 1, 2, and 3 of Formal Methods connect in modern engineering:
              </p>
              <ul>
                <li>
                  <strong>Explicit-state (TLC) vs. Symbolic (Apalache / Chapter 2 IC3):</strong> TLC shines when
                  states are small and control flow branches deeply across 15–35 steps; Apalache shines when data
                  domains are wide or when verifying an <em>inductive invariant</em> in 1 step (<MathFormula tex="k=1" />{' '}
                  satisfiability check).
                </li>
                <li>
                  <strong>Inductive invariant preview (Chapter 3):</strong> Most safety invariants{' '}
                  <code>Safe</code> are <em>not</em> inductive by themselves (arbitrary unreachable states could satisfy{' '}
                  <code>Safe</code> yet step into <code>¬Safe</code>). You strengthen <code>Safe</code> into an
                  inductive invariant <code>Ind</code> such that <code>Init ⇒ Ind</code>, <code>Ind ∧ [Next]_v ⇒ Ind&apos;</code>,
                  and <code>Ind ⇒ Safe</code>!
                </li>
              </ul>
            </>
          ),
          terms: ['Apalache (Symbolic SMT)', 'TLA+ Proof System (TLAPS)', 'Deterministic Simulation Testing (DST)'],
          references: [
            {
              label: 'TLA+ Model Checking Made Symbolic',
              authors: 'Konnov, I., Kukovec, J., & Tran, T.-H.',
              venue: 'Proceedings of the ACM on Programming Languages (OOPSLA), 3, Article 123',
              year: 2019,
            },
            {
              label: 'TLA+ Proofs',
              authors: 'Cousineau, D., Doligez, D., Lamport, L., Merz, S., Ricketts, D., & Vanzetto, H.',
              venue: 'Formal Methods (FM 2012), LNCS 7436, pp. 147–154',
              year: 2012,
            },
          ],
        },
        {
          id: 'tla-state-machine-lab',
          title: 'Interactive Lab: TLA+ State Machine, Fairness & Lasso Explorer',
          subtitle: 'Predict first at Step 0, then expand transitions, test WF vs. SF, and inspect finite prefixes vs. lassos',
          tag: 'Interactive Lab · Model Checker',
          fragments: 0,
          takeaway:
            'Safety violations terminate BFS with a finite prefix; liveness violations require an infinite lasso where fairness (WF vs. SF) fails to rule out starvation or stuttering.',
          visual: <TlaStateMachineLab />,
          notes: (
            <>
              <p>
                Walk through all four TLA+ verification scenarios starting at Step 0 (Predict → Expand Transitions →
                Check Property / Fairness → Counterexample &amp; Verdict):
              </p>
              <ol>
                <li>
                  <strong>Mutex Race (Safety):</strong> Non-atomic check-then-set reaches <code>(cs, cs)</code> in 3
                  transitions—TLC catches this with a minimal finite prefix.
                </li>
                <li>
                  <strong>No Fairness (Liveness):</strong> An atomic Compare-and-Swap (CAS) lock guarantees Safety, yet
                  without <code>WF</code>/<code>SF</code>, both stuttering <code>s1 → s1</code> and rival hogging{' '}
                  <code>s1 ↔ s2</code> produce infinite lassos starving <code>P0</code>.
                </li>
                <li>
                  <strong>WF Fails Contention (SF Needed):</strong> Toggle between <code>WF_vars(P0_Enter)</code> and{' '}
                  <code>SF_vars(P0_Enter)</code> at Step 2–3 to watch Strong Fairness eliminate the{' '}
                  <code>s0 ↔ s1</code> starvation cycle!
                </li>
                <li>
                  <strong>Stuttering Refinement (Valid):</strong> Observe how <code>[Next]_v</code> admits the internal{' '}
                  <code>prep</code> step where abstract <code>v</code> stays <code>0</code>.
                </li>
              </ol>
            </>
          ),
          terms: ['Weak Fairness (WF)', 'Strong Fairness (SF)', 'Stuttering Invariance'],
        },
        {
          id: 'check-fairness-stuttering-tlc',
          title: 'Diagnostic Check: Fairness, Stuttering & TLC Counterexamples',
          subtitle: 'Predict → Observe → Explain',
          tag: 'Retrieval Check · Section 1.2.3',
          fragments: 0,
          takeaway:
            'Weak Fairness fails whenever a contended action’s enablement flickers FALSE infinitely often; Strong Fairness enforces progress on infinitely-often enabled actions.',
          visual: (
            <CheckQuestion
              scenario="A mutex spec uses Spec == Init /\\ [][Next]_vars /\\ WF_vars(P0_Enter). Thread P0 is in 'try', while Thread P1 can acquire and release the shared lock in an infinite loop. TLC prints a 6-state lasso counterexample ending with 'Back to state 2' where NoStarvation fails."
              prompt="Why did TLC accept this starving loop despite WF_vars(P0_Enter), and how do you fix the specification?"
              options={[
                {
                  id: 'a',
                  label: 'P0_Enter flickers enabled/disabled as P1 holds the lock, so WF is vacuously satisfied; upgrade to SF_vars(P0_Enter) or model a fair queue',
                  detail: 'WF requires continuous enablement (◇□ ENABLED), whereas Strong Fairness (SF) triggers on □◇ ENABLED.',
                },
                {
                  id: 'b',
                  label: 'TLC ignores WF during liveness checking unless SYMMETRY is enabled in MC.cfg',
                  detail: 'TLC evaluates both WF and SF during Tarjan SCC liveness checking regardless of symmetry.',
                },
                {
                  id: 'c',
                  label: 'Writing [Next]_vars disabled P0_Enter permanently; replace [][Next]_vars with []Next',
                  detail: 'Stuttering brackets permit no-ops; removing them breaks stuttering invariance and does not fix rival contention.',
                },
                {
                  id: 'd',
                  label: 'The lasso proves MutualExclusion (Safety) failed at state 2; add a TypeOK invariant',
                  detail: 'A "Back to state k" lasso is a Liveness counterexample, not a finite Safety violation.',
                },
              ]}
              correctId="a"
              explanation="Whenever P1 acquires the lock, P0_Enter becomes DISABLED (lock ≠ free). Because P0_Enter is NOT continuously enabled (◇□ ENABLED is FALSE), Weak Fairness WF_vars(P0_Enter) places zero obligation on P0_Enter along the cycle! Upgrading to Strong Fairness SF_vars(P0_Enter) (or implementing a fair ticket/FIFO queue in the protocol itself) catches the infinitely-often enabled opportunity and eliminates the starving lasso."
            />
          ),
          notes: (
            <>
              <p>
                In real engineering practice, finding that a protocol needs <code>SF</code> rather than <code>WF</code>{' '}
                is a huge design insight: it warns you that your implementation cannot rely on a naive spinlock—you
                must build fairness into the algorithm (e.g., ticket queue, MCS lock, or backoff)!
              </p>
            </>
          ),
        },
      ],
    },
  ],
};
