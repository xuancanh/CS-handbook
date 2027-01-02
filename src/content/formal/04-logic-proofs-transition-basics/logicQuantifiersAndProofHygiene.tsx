import type { Topic } from '@/types/content';
import { Callout } from '@/components/Callout';
import {
  CheckQuestion,
  CodeWalkthrough,
  Derivation,
  Fragment,
  MathFormula,
  StateTrace,
} from '@/primitives';

function TinyStateMachinesSvg() {
  return (
    <svg
      viewBox="0 0 820 228"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 820, margin: '0 auto' }}
      role="img"
      aria-label="Two tiny concrete state machines: a 3-state deterministic traffic light cycling Red to Green to Yellow, and a 2-process naive mutex showing a race-condition interleaving leading to both processes in the critical section"
    >
      <defs>
        <marker id="tsm-arr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--accent)" />
        </marker>
        <marker id="tsm-arr-ok" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--ok)" />
        </marker>
        <marker id="tsm-arr-danger" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--danger)" />
        </marker>
      </defs>

      {/* Left: 3-State Traffic Light */}
      <rect x="14" y="10" width="320" height="208" rx="10" fill="var(--bg-elevated)" stroke="var(--accent)" strokeWidth="1.6" />
      <text x="28" y="32" fontSize="11.5" fontWeight="700" fill="var(--accent)">
        A. 3-State Traffic Light (1 Choice per Step)
      </text>
      <text x="28" y="48" fontSize="9.4" fill="var(--text-muted)">
        Each circle is a state s; each arrow is a step (s, s&apos;)
      </text>

      {/* States */}
      <circle cx="174" cy="88" r="24" fill="var(--danger-soft)" stroke="var(--danger)" strokeWidth="1.8" />
      <text x="174" y="92" textAnchor="middle" fontSize="10.5" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--danger)">
        RED
      </text>

      <circle cx="256" cy="162" r="24" fill="var(--ok-soft)" stroke="var(--ok)" strokeWidth="1.8" />
      <text x="256" y="166" textAnchor="middle" fontSize="10" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--ok)">
        GREEN
      </text>

      <circle cx="92" cy="162" r="24" fill="var(--warn-soft)" stroke="var(--warn)" strokeWidth="1.8" />
      <text x="92" y="166" textAnchor="middle" fontSize="9.5" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--warn)">
        YELLOW
      </text>

      {/* Arrows */}
      <line x1="194" y1="104" x2="236" y2="142" stroke="var(--accent)" strokeWidth="1.8" markerEnd="url(#tsm-arr)" />
      <line x1="231" y1="162" x2="119" y2="162" stroke="var(--accent)" strokeWidth="1.8" markerEnd="url(#tsm-arr)" />
      <line x1="112" y1="142" x2="154" y2="104" stroke="var(--accent)" strokeWidth="1.8" markerEnd="url(#tsm-arr)" />
      <text x="233" y="118" fontSize="8.8" fontFamily="var(--font-mono)" fill="var(--text-muted)">timer</text>
      <text x="174" y="177" textAnchor="middle" fontSize="8.8" fontFamily="var(--font-mono)" fill="var(--text-muted)">timer</text>
      <text x="103" y="118" fontSize="8.8" fontFamily="var(--font-mono)" fill="var(--text-muted)">timer</text>

      <text x="174" y="205" textAnchor="middle" fontSize="9.2" fill="var(--text-secondary)">
        Deterministic: 3 states, zero concurrency surprises.
      </text>

      {/* Right: 2-Process Naive Mutex */}
      <rect x="348" y="10" width="458" height="208" rx="10" fill="var(--bg-elevated)" stroke="var(--danger-border)" strokeWidth="1.6" />
      <text x="364" y="32" fontSize="11.5" fontWeight="700" fill="var(--danger)">
        B. 2-Process Naive Mutex (Shared lock Bit = 0 or 1)
      </text>
      <text x="364" y="48" fontSize="9.4" fill="var(--text-muted)">
        Separate steps: check (lock==0) -&gt; try, then set (lock=1) -&gt; cs
      </text>

      {/* Init s0 */}
      <rect x="362" y="102" width="114" height="44" rx="7" fill="var(--ok-soft)" stroke="var(--ok)" strokeWidth="1.7" />
      <text x="419" y="121" textAnchor="middle" fontSize="9.6" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
        idle, idle
      </text>
      <text x="419" y="136" textAnchor="middle" fontSize="9" fontFamily="var(--font-mono)" fill="var(--ok)">
        lock = 0 (s0)
      </text>

      {/* P0 try */}
      <rect x="514" y="102" width="114" height="44" rx="7" fill="var(--accent-soft)" stroke="var(--accent)" strokeWidth="1.6" />
      <text x="571" y="121" textAnchor="middle" fontSize="9.6" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
        try, idle
      </text>
      <text x="571" y="136" textAnchor="middle" fontSize="9" fontFamily="var(--font-mono)" fill="var(--accent)">
        lock = 0 (s1)
      </text>

      {/* Safe branch: P0 enters cs */}
      <rect x="668" y="64" width="122" height="44" rx="7" fill="var(--ok-soft)" stroke="var(--ok)" strokeWidth="1.6" />
      <text x="729" y="83" textAnchor="middle" fontSize="9.6" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
        cs, idle
      </text>
      <text x="729" y="98" textAnchor="middle" fontSize="9" fontFamily="var(--font-mono)" fill="var(--ok)">
        lock = 1 (SAFE)
      </text>

      {/* Bug branch: P1 ALSO reads lock==0 -> both try -> both cs */}
      <rect x="666" y="142" width="126" height="44" rx="7" fill="var(--danger-soft)" stroke="var(--danger)" strokeWidth="1.9" />
      <text x="729" y="161" textAnchor="middle" fontSize="9.4" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--danger)">
        try,try → cs,cs
      </text>
      <text x="729" y="176" textAnchor="middle" fontSize="9" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--danger)">
        MUTEX BROKEN!
      </text>

      {/* Arrows */}
      <line x1="476" y1="124" x2="510" y2="124" stroke="var(--accent)" strokeWidth="1.8" markerEnd="url(#tsm-arr)" />
      <text x="493" y="114" textAnchor="middle" fontSize="8.2" fontFamily="var(--font-mono)" fill="var(--text-muted)">P0 chk</text>

      <line x1="628" y1="112" x2="664" y2="90" stroke="var(--ok)" strokeWidth="1.8" markerEnd="url(#tsm-arr-ok)" />
      <text x="641" y="92" textAnchor="middle" fontSize="8" fontFamily="var(--font-mono)" fill="var(--ok)">P0 set</text>

      <line x1="628" y1="136" x2="664" y2="158" stroke="var(--danger)" strokeWidth="2" markerEnd="url(#tsm-arr-danger)" />
      <text x="642" y="162" textAnchor="middle" fontSize="8" fontFamily="var(--font-mono)" fill="var(--danger)">P1 chk</text>

      <text x="577" y="205" textAnchor="middle" fontSize="9.2" fill="var(--text-secondary)">
        1-in-10,000 scheduler interleaving hits the red branch!
      </text>
    </svg>
  );
}

function NaturalDeductionRulesSvg() {
  const cards = [
    {
      title: '1. Conjunction (∧: AND)',
      tone: 'accent' as const,
      rules: [
        { name: '∧-I (Introduce)', top: 'A      B', bot: 'A ∧ B', note: 'Prove both separately' },
        { name: '∧-E (Eliminate)', top: 'A ∧ B', bot: 'A   (or B)', note: 'Project either side' },
      ],
    },
    {
      title: '2. Implication (⇒: IF)',
      tone: 'ok' as const,
      rules: [
        { name: '⇒-E (Modus Ponens)', top: 'A    A ⇒ B', bot: 'B', note: 'Fire rule once A holds' },
        { name: '⇒-I (Cond. Proof)', top: '[A] ... B', bot: 'A ⇒ B', note: 'Assume A, derive B' },
      ],
    },
    {
      title: '3. Disjunction (∨: OR)',
      tone: 'purple' as const,
      rules: [
        { name: '∨-I (Introduce)', top: 'A', bot: 'A ∨ B', note: 'Weaken with any B' },
        { name: '∨-E (Case Split)', top: 'A∨B  A⇒C  B⇒C', bot: 'C', note: 'Prove C in both cases' },
      ],
    },
    {
      title: '4. Negation (¬, ⊥: RAA)',
      tone: 'danger' as const,
      rules: [
        { name: '¬-E (Clash)', top: 'A      ¬A', bot: '⊥', note: 'Contradiction (False)' },
        { name: '¬-I (Reductio/RAA)', top: '[A] ... ⊥', bot: '¬A', note: 'Assume A, hit ⊥' },
      ],
    },
  ];

  const palette = {
    accent: { stroke: 'var(--accent)', fill: 'var(--accent-soft)', text: 'var(--accent)' },
    ok: { stroke: 'var(--ok)', fill: 'var(--ok-soft)', text: 'var(--ok)' },
    purple: { stroke: 'var(--purple)', fill: 'var(--purple-soft)', text: 'var(--purple)' },
    danger: { stroke: 'var(--danger)', fill: 'var(--danger-soft)', text: 'var(--danger)' },
  };

  return (
    <svg
      viewBox="0 0 820 248"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 820, margin: '0 auto' }}
      role="img"
      aria-label="Natural deduction introduction and elimination inference rules for conjunction, implication, disjunction, and negation contradiction"
    >
      {/* Notation legend bar */}
      <rect x="14" y="8" width="792" height="32" rx="7" fill="var(--bg-subtle)" stroke="var(--border-strong)" />
      <text x="410" y="28" textAnchor="middle" fontSize="9.4" fontWeight="600" fill="var(--text-secondary)">
        Bar = &quot;from top premises, conclude bottom&quot;  ·  [A] = temporary assumption (discharged at bar)  ·  ⊥ = contradiction (False)  ·  ⊢ = &quot;proves&quot;
      </text>

      {cards.map((card, ci) => {
        const x = 14 + ci * 201;
        const p = palette[card.tone];
        return (
          <g key={card.title}>
            <rect
              x={x}
              y="50"
              width="189"
              height="190"
              rx="10"
              fill="var(--bg-elevated)"
              stroke={p.stroke}
              strokeWidth="1.6"
            />
            <text x={x + 94.5} y="71" textAnchor="middle" fontSize="10.4" fontWeight="700" fill={p.text}>
              {card.title}
            </text>

            {card.rules.map((r, ri) => {
              const ry = 82 + ri * 77;
              return (
                <g key={r.name}>
                  <rect x={x + 10} y={ry} width="169" height="67" rx="7" fill={p.fill} stroke={p.stroke} strokeWidth="0.8" opacity="0.95" />
                  <text x={x + 94.5} y={ry + 15} textAnchor="middle" fontSize="8.8" fontWeight="700" fill={p.text}>
                    {r.name}
                  </text>
                  <text x={x + 94.5} y={ry + 31} textAnchor="middle" fontSize="10.4" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
                    {r.top}
                  </text>
                  <line x1={x + 28} y1={ry + 37} x2={x + 161} y2={ry + 37} stroke="var(--text)" strokeWidth="1.4" />
                  <text x={x + 94.5} y={ry + 50} textAnchor="middle" fontSize="10.6" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
                    {r.bot}
                  </text>
                  <text x={x + 94.5} y={ry + 62} textAnchor="middle" fontSize="8.2" fill="var(--text-muted)">
                    {r.note}
                  </text>
                </g>
              );
            })}
          </g>
        );
      })}
    </svg>
  );
}

function AmbiguityVsFormalSpecSvg() {
  return (
    <svg
      viewBox="0 0 820 208"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 820, margin: '0 auto' }}
      role="img"
      aria-label="Comparison between ambiguous English specification prose and unambiguous Boolean propositional logic"
    >
      <defs>
        <marker id="lg-arr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--accent)" />
        </marker>
      </defs>

      {/* Left: English Ambiguity */}
      <rect x="14" y="10" width="368" height="188" rx="10" fill="var(--bg-elevated)" stroke="var(--danger-border)" strokeWidth="1.6" />
      <text x="30" y="34" fontSize="11.8" fontWeight="700" fill="var(--danger)">
        A. Natural Language Specification (Ambiguous)
      </text>
      <rect x="30" y="48" width="336" height="44" rx="7" fill="var(--danger-soft)" stroke="var(--danger-border)" />
      <text x="198" y="66" textAnchor="middle" fontSize="10.2" fontWeight="600" fill="var(--text)">
        &quot;Reject requests if the token is expired and
      </text>
      <text x="198" y="82" textAnchor="middle" fontSize="10.2" fontWeight="600" fill="var(--text)">
        not cached, or the user is suspended.&quot;
      </text>

      <rect x="30" y="104" width="160" height="78" rx="7" fill="var(--bg-subtle)" stroke="var(--border-strong)" />
      <text x="110" y="123" textAnchor="middle" fontSize="10" fontWeight="700" fill="var(--warn)">
        Reading 1 (Dev A)
      </text>
      <text x="110" y="142" textAnchor="middle" fontSize="9.8" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        (E &amp;&amp; !C) || S
      </text>
      <text x="110" y="162" textAnchor="middle" fontSize="9" fill="var(--text-muted)">
        Suspended always rejected
      </text>

      <rect x="206" y="104" width="160" height="78" rx="7" fill="var(--bg-subtle)" stroke="var(--border-strong)" />
      <text x="286" y="123" textAnchor="middle" fontSize="10" fontWeight="700" fill="var(--warn)">
        Reading 2 (Dev B)
      </text>
      <text x="286" y="142" textAnchor="middle" fontSize="9.8" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        E &amp;&amp; (!C || S)
      </text>
      <text x="286" y="162" textAnchor="middle" fontSize="9" fill="var(--text-muted)">
        Suspended passes if !E!
      </text>

      {/* Connector */}
      <line x1="386" y1="104" x2="432" y2="104" stroke="var(--accent)" strokeWidth="2" markerEnd="url(#lg-arr)" />

      {/* Right: Formal Logic */}
      <rect x="438" y="10" width="368" height="188" rx="10" fill="var(--bg-elevated)" stroke="var(--ok)" strokeWidth="1.7" />
      <text x="454" y="34" fontSize="11.8" fontWeight="700" fill="var(--ok)">
        B. Propositional Logic Specification (Exact)
      </text>
      <rect x="454" y="48" width="336" height="44" rx="7" fill="var(--ok-soft)" stroke="var(--ok-border)" />
      <text x="622" y="66" textAnchor="middle" fontSize="10.8" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
        Reject &lt;=&gt; (Expired /\ ~Cached) \/ Suspended
      </text>
      <text x="622" y="82" textAnchor="middle" fontSize="9.4" fill="var(--text-muted)">
        Parentheses + truth-functional operators allow ZERO drift
      </text>

      <rect x="454" y="104" width="336" height="78" rx="7" fill="var(--accent-soft)" stroke="var(--accent-border)" />
      <text x="622" y="124" textAnchor="middle" fontSize="10.4" fontWeight="700" fill="var(--accent)">
        Why Specs Break Before Code Does
      </text>
      <text x="622" y="143" textAnchor="middle" fontSize="9.6" fill="var(--text-secondary)">
        1. Precedence ambiguity (&quot;and ... or ...&quot;) vanishes in logic.
      </text>
      <text x="622" y="160" textAnchor="middle" fontSize="9.6" fill="var(--text-secondary)">
        2. Corner cases (e.g., E=F, C=T, S=T) become testable rows.
      </text>
    </svg>
  );
}

function ImplicationTruthTableSvg() {
  const rows = [
    { p: 'T', q: 'T', imp: 'T', disj: 'T', tag: 'Rule fired & upheld', tone: 'ok' as const },
    { p: 'T', q: 'F', imp: 'F', disj: 'F', tag: 'VIOLATION (only false row!)', tone: 'danger' as const },
    { p: 'F', q: 'T', imp: 'T', disj: 'T', tag: 'Vacuously True (P false)', tone: 'accent' as const },
    { p: 'F', q: 'F', imp: 'T', disj: 'T', tag: 'Vacuously True (P false)', tone: 'accent' as const },
  ];

  return (
    <svg
      viewBox="0 0 820 202"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 820, margin: '0 auto' }}
      role="img"
      aria-label="Truth table comparing P implies Q with not-P or Q, highlighting the single false row (T, F) and the two vacuously true rows when P is false"
    >
      <rect x="14" y="8" width="792" height="186" rx="10" fill="var(--bg-elevated)" stroke="var(--border-strong)" strokeWidth="1.4" />
      <text x="42" y="30" fontSize="10.5" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text-muted)">P</text>
      <text x="108" y="30" fontSize="10.5" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text-muted)">Q</text>
      <text x="184" y="30" fontSize="10.5" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--accent)">P =&gt; Q</text>
      <text x="292" y="30" fontSize="10.5" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--purple)">~P \/ Q</text>
      <text x="424" y="30" fontSize="10.5" fontWeight="700" fill="var(--text-muted)">SEMANTIC INTERPRETATION (CONTRACT VIEW)</text>
      <line x1="24" y1="39" x2="796" y2="39" stroke="var(--border)" />

      {rows.map((r, i) => {
        const y = 47 + i * 35;
        const fill =
          r.tone === 'ok'
            ? 'var(--ok-soft)'
            : r.tone === 'danger'
            ? 'var(--danger-soft)'
            : 'var(--accent-soft)';
        const stroke =
          r.tone === 'ok'
            ? 'var(--ok-border)'
            : r.tone === 'danger'
            ? 'var(--danger-border)'
            : 'var(--accent-border)';
        const txt =
          r.tone === 'ok' ? 'var(--ok)' : r.tone === 'danger' ? 'var(--danger)' : 'var(--accent)';
        return (
          <g key={`${r.p}-${r.q}`} transform={`translate(0, ${y})`}>
            <rect x="24" y="0" width="772" height="29" rx="6" fill={fill} stroke={stroke} />
            <text x="46" y="19" fontSize="11.5" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">{r.p}</text>
            <text x="112" y="19" fontSize="11.5" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">{r.q}</text>
            <text x="202" y="19" fontSize="12" fontWeight="700" fontFamily="var(--font-mono)" fill={txt}>{r.imp}</text>
            <text x="314" y="19" fontSize="12" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--purple)">{r.disj}</text>
            <text x="424" y="19" fontSize="10.8" fontWeight="700" fill={txt}>{r.tag}</text>
          </g>
        );
      })}
    </svg>
  );
}

function QuantifierDomainSvg() {
  return (
    <svg
      viewBox="0 0 820 198"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 820, margin: '0 auto' }}
      role="img"
      aria-label="Universal quantifier forall as conjunction over finite domain elements versus existential quantifier exists as disjunction, including empty domain behavior"
    >
      {/* Left: Universal */}
      <rect x="14" y="10" width="386" height="178" rx="10" fill="var(--bg-elevated)" stroke="var(--accent)" strokeWidth="1.6" />
      <text x="30" y="33" fontSize="12" fontWeight="700" fill="var(--accent)">
        A. Universal: ∀x ∈ S, P(x) (Big AND)
      </text>
      <text x="30" y="50" fontSize="10.2" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        Finite S = &#123;n1, n2, n3&#125;  ⇒  P(n1) ∧ P(n2) ∧ P(n3)
      </text>

      {['n1: P=T', 'n2: P=T', 'n3: P=F'].map((lbl, idx) => {
        const isFalse = lbl.includes('F');
        return (
          <g key={lbl}>
            <rect
              x={34 + idx * 120}
              y="66"
              width="106"
              height="36"
              rx="7"
              fill={isFalse ? 'var(--danger-soft)' : 'var(--ok-soft)'}
              stroke={isFalse ? 'var(--danger)' : 'var(--ok)'}
              strokeWidth="1.5"
            />
            <text
              x={87 + idx * 120}
              y="88"
              textAnchor="middle"
              fontSize="10.5"
              fontWeight="700"
              fontFamily="var(--font-mono)"
              fill={isFalse ? 'var(--danger)' : 'var(--ok)'}
            >
              {lbl}
            </text>
          </g>
        );
      })}

      <rect x="30" y="116" width="354" height="58" rx="7" fill="var(--bg-subtle)" stroke="var(--border)" />
      <text x="207" y="135" textAnchor="middle" fontSize="10.2" fontWeight="700" fill="var(--danger)">
        One counterexample n3 falsifies ∀x ∈ S, P(x)
      </text>
      <text x="207" y="152" textAnchor="middle" fontSize="9.4" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        S = ∅ ⇒ ∀x ∈ ∅, P(x) is VACUOUSLY TRUE
      </text>
      <text x="207" y="166" textAnchor="middle" fontSize="8.8" fill="var(--text-muted)">
        (identity element of AND is True)
      </text>

      {/* Right: Existential */}
      <rect x="420" y="10" width="386" height="178" rx="10" fill="var(--bg-elevated)" stroke="var(--purple)" strokeWidth="1.6" />
      <text x="436" y="33" fontSize="12" fontWeight="700" fill="var(--purple)">
        B. Existential: ∃x ∈ S, P(x) (Big OR)
      </text>
      <text x="436" y="50" fontSize="10.2" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        Finite S = &#123;n1, n2, n3&#125;  ⇒  P(n1) ∨ P(n2) ∨ P(n3)
      </text>

      {['n1: P=F', 'n2: P=T', 'n3: P=F'].map((lbl, idx) => {
        const isTrue = lbl.includes('T');
        return (
          <g key={lbl}>
            <rect
              x={440 + idx * 120}
              y="66"
              width="106"
              height="36"
              rx="7"
              fill={isTrue ? 'var(--ok-soft)' : 'var(--bg-subtle)'}
              stroke={isTrue ? 'var(--ok)' : 'var(--border-strong)'}
              strokeWidth="1.5"
            />
            <text
              x={493 + idx * 120}
              y="88"
              textAnchor="middle"
              fontSize="10.5"
              fontWeight="700"
              fontFamily="var(--font-mono)"
              fill={isTrue ? 'var(--ok)' : 'var(--text-muted)'}
            >
              {lbl}
            </text>
          </g>
        );
      })}

      <rect x="436" y="116" width="354" height="58" rx="7" fill="var(--bg-subtle)" stroke="var(--border)" />
      <text x="613" y="135" textAnchor="middle" fontSize="10.2" fontWeight="700" fill="var(--ok)">
        One witness n2 satisfies ∃x ∈ S, P(x)
      </text>
      <text x="613" y="152" textAnchor="middle" fontSize="9.4" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        S = ∅ ⇒ ∃x ∈ ∅, P(x) is ALWAYS FALSE
      </text>
      <text x="613" y="166" textAnchor="middle" fontSize="8.8" fill="var(--text-muted)">
        (identity element of OR is False)
      </text>
    </svg>
  );
}

function QuantifierOrderSvg() {
  return (
    <svg
      viewBox="0 0 820 202"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 820, margin: '0 auto' }}
      role="img"
      aria-label="Matrix comparison between forall x exists y (each row has at least one matching column) and exists y forall x (one single column matches every row)"
    >
      {/* Left: forall x exists y */}
      <rect x="14" y="10" width="386" height="182" rx="10" fill="var(--bg-elevated)" stroke="var(--accent)" strokeWidth="1.6" />
      <text x="30" y="33" fontSize="12" fontWeight="700" fill="var(--accent)">
        A. ∀r ∈ Req, ∃n ∈ Node: Handles(n, r)
      </text>
      <text x="30" y="49" fontSize="9.8" fill="var(--text-muted)">
        &quot;Every request has SOME node that handles it&quot; (y can vary per x!)
      </text>

      {/* 3x3 Grid Left */}
      {['r1', 'r2', 'r3'].map((r, ri) => (
        <g key={`l-${r}`}>
          <text x="48" y={84 + ri * 32} fontSize="10.5" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">{r}</text>
          {[0, 1, 2].map((ci) => {
            const hit = ri === ci;
            return (
              <rect
                key={`lc-${ri}-${ci}`}
                x={82 + ci * 86}
                y={66 + ri * 32}
                width="74"
                height="24"
                rx="5"
                fill={hit ? 'var(--ok-soft)' : 'var(--bg-subtle)'}
                stroke={hit ? 'var(--ok)' : 'var(--border)'}
              />
            );
          })}
          {[0, 1, 2].map((ci) => {
            const hit = ri === ci;
            return (
              <text
                key={`lt-${ri}-${ci}`}
                x={119 + ci * 86}
                y={82 + ri * 32}
                textAnchor="middle"
                fontSize="10"
                fontWeight="700"
                fontFamily="var(--font-mono)"
                fill={hit ? 'var(--ok)' : 'var(--text-faint)'}
              >
                {hit ? `n${ci + 1} ✓` : '·'}
              </text>
            );
          })}
        </g>
      ))}
      <text x="207" y="176" textAnchor="middle" fontSize="9.8" fontWeight="700" fill="var(--ok)">
        TRUE here (sharded load balancer) — weaker statement
      </text>

      {/* Right: exists y forall x */}
      <rect x="420" y="10" width="386" height="182" rx="10" fill="var(--bg-elevated)" stroke="var(--purple)" strokeWidth="1.6" />
      <text x="436" y="33" fontSize="12" fontWeight="700" fill="var(--purple)">
        B. ∃n ∈ Node, ∀r ∈ Req: Handles(n, r)
      </text>
      <text x="436" y="49" fontSize="9.8" fill="var(--text-muted)">
        &quot;ONE single node handles EVERY request&quot; (universal witness n*)
      </text>

      {/* 3x3 Grid Right */}
      {['r1', 'r2', 'r3'].map((r, ri) => (
        <g key={`r-${r}`}>
          <text x="454" y={84 + ri * 32} fontSize="10.5" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">{r}</text>
          {[0, 1, 2].map((ci) => {
            const hit = ci === 1;
            return (
              <rect
                key={`rc-${ri}-${ci}`}
                x={488 + ci * 86}
                y={66 + ri * 32}
                width="74"
                height="24"
                rx="5"
                fill={hit ? 'var(--purple-soft)' : 'var(--bg-subtle)'}
                stroke={hit ? 'var(--purple)' : 'var(--border)'}
              />
            );
          })}
          {[0, 1, 2].map((ci) => {
            const hit = ci === 1;
            return (
              <text
                key={`rt-${ri}-${ci}`}
                x={525 + ci * 86}
                y={82 + ri * 32}
                textAnchor="middle"
                fontSize="10"
                fontWeight="700"
                fontFamily="var(--font-mono)"
                fill={hit ? 'var(--purple)' : 'var(--text-faint)'}
              >
                {hit ? 'n2 ✓' : '·'}
              </text>
            );
          })}
        </g>
      ))}
      <text x="613" y="176" textAnchor="middle" fontSize="9.8" fontWeight="700" fill="var(--purple)">
        STRONGER: (∃n ∀r) ⇒ (∀r ∃n), NEVER the reverse!
      </text>
    </svg>
  );
}

const SPEC_VS_IMPL_CODE = `# SPECIFICATION ("WHAT"): Declarative Post-Condition
# Independent of algorithm! Checked against any candidate output.
def is_sorted_spec(inp: list[int], out: list[int]) -> bool:
    ordered = all(out[i] <= out[i + 1] for i in range(len(out) - 1))
    same_bag = (len(inp) == len(out)) and all(
        inp.count(x) == out.count(x) for x in set(inp)
    )
    return ordered and same_bag

# IMPLEMENTATION ("HOW"): Imperative Insertion Sort
# Fast in-place state updates; must satisfy is_sorted_spec(old_a, a)
def sort_impl(a: list[int]) -> list[int]:
    for i in range(1, len(a)):
        key = a[i]
        j = i - 1
        while j >= 0 and a[j] > key:
            a[j + 1] = a[j]
            j -= 1
        a[j + 1] = key
    return a`;

export const logicQuantifiersAndProofHygieneTopic: Topic = {
  id: 'logic-quantifiers-and-proof-hygiene',
  number: '1.1',
  title: 'Propositional & Predicate Logic, Quantifiers & Proof Hygiene',
  summary:
    'Start from tiny concrete state machines and interleaving bugs, then build formal reasoning from Boolean connectives and implication vacuous truth through De Morgan negation, First-Order Logic (FOL) quantifier alternation, natural deduction, structural induction, and separating Specification ("what") from Implementation ("how").',
  status: 'ready',
  sections: [
    {
      id: 'propositional-logic-connectives-truth-tables',
      number: '1.1.1',
      title: 'Concrete State Machines, Propositional Logic & De Morgan’s Laws',
      depth: 'concept',
      summary:
        'Motivate formal methods with a 3-state traffic light and a 2-process naive mutex interleaving bug, eliminate natural-language specification drift using propositional connectives, master vacuous truth in implication (P => Q), negate compound guards accurately via De Morgan’s Laws, and isolate implication counterexamples.',
      prerequisites: [],
      terms: [
        'State & Transition (s, s\')',
        'Interleaving',
        'Invariant',
        'Propositional Logic',
        'Implication (P => Q)',
        'Vacuous Truth',
        "De Morgan's Laws",
        'Contrapositive',
      ],
      slides: [
        {
          id: 'tiny-state-machines-and-interleavings',
          title: 'Two Tiny State Machines & Why Unit Tests Miss Interleavings',
          subtitle: 'Start with a traffic light and a 2-process naive mutex before introducing a single line of formal logic',
          tag: 'On-Ramp · Plain English',
          fragments: 2,
          takeaway:
            'A single test run checks one schedule; exhaustive formal reasoning inspects every possible interleaving of states and transitions so rare 1-in-10,000 races cannot hide.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
              <TinyStateMachinesSvg />
              <div className="lab-grid-2">
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--accent-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--accent)' }}>
                      Vocabulary Primer (Plain English)
                    </div>
                    <p style={{ margin: 0, fontSize: '0.8rem', color: 'var(--text-secondary)', lineHeight: 1.5 }}>
                      <strong>State (<MathFormula tex="s" />):</strong> One complete snapshot of every variable (e.g.,{' '}
                      <code>idle, idle, lock=0</code>).{' '}
                      <strong>Transition (<MathFormula tex="s, s'" />):</strong> One legal step moving from snapshot{' '}
                      <MathFormula tex="s" /> to next snapshot <MathFormula tex="s'" />.{' '}
                      <strong>Interleaving:</strong> Any order in which concurrent processes take turns executing steps.{' '}
                      <strong>Invariant:</strong> A safety promise that must stay true in <em>every</em> reachable state.
                    </p>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--warn-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--warn)' }}>
                      Unit Test vs. Exhaustive Check
                    </div>
                    <p style={{ margin: 0, fontSize: '0.8rem', color: 'var(--text-secondary)', lineHeight: 1.5 }}>
                      A <strong>unit test</strong> runs one timing schedule—say, Process 0 checks <code>lock == 0</code>,
                      sets <code>lock = 1</code>, and finishes before Process 1 runs. It passes 9,999 times! An{' '}
                      <strong>exhaustive check</strong> explores <em>every</em> branch at every step, immediately
                      catching the 1-in-10,000 interleaving where both read <code>lock == 0</code> before either writes{' '}
                      <code>lock = 1</code>.
                    </p>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                Before touching a single truth table or Greek symbol, picture two tiny machines you already understand
                intuitively. On the left is a 3-state traffic light: it starts in <code>RED</code>, switches to{' '}
                <code>GREEN</code>, then <code>YELLOW</code>, and repeats. Because there is only one choice out of each
                state, running it once effectively tests its entire behavior. That makes deterministic single-threaded
                code feel comfortable under ordinary unit testing.
              </p>
              <p>
                Now look at the right side of the diagram: two processes, <code>P0</code> and <code>P1</code>, share a
                single Boolean variable <code>lock</code> (initially <code>0</code>, meaning free). Each process moves
                from <code>idle</code> to <code>try</code> by checking whether <code>lock == 0</code>, and only on a
                separate step enters its critical section (<code>cs</code>) and writes <code>lock = 1</code>. Every
                arrow represents a single atomic transition <MathFormula tex="(s, s')" /> from the current snapshot to
                the next.
              </p>
              <p>
                In a typical unit test, the Operating System (OS) scheduler runs <code>P0</code> straight along the
                green branch: check <code>lock == 0</code>, set <code>lock = 1</code>, enter <code>cs</code>, and later
                release the lock. Nothing goes wrong. Yet whenever two processes are both ready, the scheduler can
                pause <code>P0</code> right after its check and let <code>P1</code> read the same stale{' '}
                <code>lock == 0</code>. Both pass the guard, both enter <code>cs</code>, and the mutual-exclusion
                invariant shatters. Formal methods exist to reason over <em>every</em> interleaving instead of crossing
                our fingers on a handful of test runs.
              </p>
            </>
          ),
          terms: ["State & Transition (s, s')", 'Interleaving', 'Invariant'],
        },
        {
          id: 'hand-trace-mutex-invariants-and-why-logic',
          title: 'Hand-Tracing the Mutex Bug & Our Book Roadmap',
          subtitle: 'Follow the exact interleaving step by step—then see why exact logic and proof rules unlock Chapters 2–8',
          tag: 'On-Ramp · Worked Trace',
          fragments: 2,
          takeaway:
            'Hand-tracing exposes the bug on 2 processes, while precise logic and proof rules scale that same rigor to distributed protocols, compilers, kernels, and production code.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
              <StateTrace
                title="2-Process Naive Mutex: The Interleaving Bug Path"
                columns={['State Variable', 'Current Value', 'Step Change']}
                steps={[
                  {
                    label: 's0 (Init)',
                    summary: 'Start state: both processes are idle and the shared lock is free (0).',
                    status: 'ok',
                    state: {
                      p0: 'idle',
                      p1: 'idle',
                      lock: '0 (free)',
                      invariant: 'OK — neither in cs',
                    },
                  },
                  {
                    label: 's1 (P0 checks)',
                    summary: 'P0 reads lock == 0 and advances to try, intending to acquire the lock next.',
                    status: 'normal',
                    state: {
                      p0: 'try (saw lock=0)',
                      p1: 'idle',
                      lock: '0 (free)',
                      invariant: 'OK — neither in cs',
                    },
                  },
                  {
                    label: 's2 (Context switch!)',
                    summary: 'Before P0 can write lock = 1, the scheduler runs P1! P1 also reads lock == 0.',
                    status: 'normal',
                    state: {
                      p0: 'try (saw lock=0)',
                      p1: 'try (saw lock=0)',
                      lock: '0 (free)',
                      invariant: 'OK so far — trouble queued!',
                    },
                  },
                  {
                    label: 's3 (P0 enters cs)',
                    summary: 'P0 resumes, writes lock = 1, and enters its critical section (cs).',
                    status: 'normal',
                    state: {
                      p0: 'cs',
                      p1: 'try (saw lock=0)',
                      lock: '1 (held)',
                      invariant: 'OK — only P0 in cs',
                    },
                  },
                  {
                    label: 's4 (P1 enters cs — BUG!)',
                    summary: 'P1 already passed the check in s2, so it enters cs right alongside P0!',
                    status: 'fault',
                    state: {
                      p0: 'cs',
                      p1: 'cs',
                      lock: '1 (held)',
                      invariant: 'VIOLATED — both in cs!',
                    },
                  },
                ]}
              />
              <div className="lab-grid-2">
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box">
                    <div className="panel-box-title">Happy Path vs. Bug Path</div>
                    <p style={{ margin: 0, fontSize: '0.8rem', color: 'var(--text-secondary)', lineHeight: 1.48 }}>
                      On the <strong>happy path</strong>, <code>P0</code> jumps from <code>s1</code> straight to{' '}
                      <code>(cs, idle, lock=1)</code>, finishes, and resets <code>lock = 0</code> before <code>P1</code>{' '}
                      checks it—so the intuitive invariant &quot;never both in <code>cs</code> at once&quot; looks fine.
                      Step through the trace above to see how a single pause between <code>s1</code> and <code>s2</code>{' '}
                      breaks it in 4 hops.
                    </p>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--purple-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--purple)' }}>
                      Where Exact Logic Takes You Next
                    </div>
                    <p style={{ margin: 0, fontSize: '0.8rem', color: 'var(--text-secondary)', lineHeight: 1.48 }}>
                      Ch 1 builds exact logic, proof rules, and transition systems so you can scale beyond paper traces
                      to <strong>TLA+</strong> (Ch 2), <strong>Alloy</strong> (Ch 3),{' '}
                      <strong>Abstract Interpretation / CEGAR / CBMC / Kani</strong> (Ch 4), <strong>SMT / Z3</strong>{' '}
                      (Ch 5), <strong>Separation Logic / Iris CSL</strong> (Ch 6), <strong>Lean 4 / Rocq</strong>{' '}
                      (Ch 7), and <strong>Production Staff Verification</strong> (Ch 8).
                    </p>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                Click through the five steps in the trace table above and watch the <code>MODIFIED</code> highlight move
                down each row. At <code>s0</code>, everything is quiet: both processes are <code>idle</code> and{' '}
                <code>lock</code> is <code>0</code>. At <code>s1</code>, <code>P0</code> reads <code>lock == 0</code> and
                records its permission to proceed by moving to <code>try</code>. If <code>P0</code> ran one more step
                right away—the happy path you see in everyday tests—it would flip <code>lock</code> to <code>1</code>,
                lock out <code>P1</code>, and finish safely.
              </p>
              <p>
                Instead, step <code>s2</code> introduces a context switch right in the gap between checking and setting.
                Because <code>lock</code> is still <code>0</code>, <code>P1</code> reaches <code>try</code> as well.
                Notice that the invariant (&quot;never both in <code>cs</code> at once&quot;) has not even broken yet at{' '}
                <code>s2</code> or <code>s3</code>! It fails at <code>s4</code> when <code>P1</code> acts on its stale
                permission and joins <code>P0</code> inside <code>cs</code>.
              </p>
              <p>
                We caught this bug by hand because there were only two processes and one bit. Real protocols have
                dozens of nodes, crashes, and message queues, where hand-tracing is impossible. Starting on the very
                next slide, we turn informal claims like &quot;never both in <code>cs</code> at once&quot; into exact{' '}
                <strong>propositional logic</strong>, then add <strong>quantifiers</strong>,{' '}
                <strong>natural deduction proofs</strong>, and <strong>inductive invariants</strong>—the shared
                vocabulary behind every tool you will meet across Chapters 2 through 8.
              </p>
            </>
          ),
        },
        {
          id: 'why-formal-logic-spec-vs-english',
          title: 'Why Formal Logic? Eliminating Ambiguous Specifications',
          subtitle: 'English prose hides operator precedence and corner cases; Boolean logic pins down every truth assignment',
          tag: 'Concept · Foundations',
          fragments: 2,
          takeaway:
            'Every specification bug begins as an unstated corner case—propositional logic replaces English precedence guesses with unambiguous truth tables.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.8rem' }}>
              <AmbiguityVsFormalSpecSvg />
              <div className="lab-grid-2">
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box">
                    <div className="panel-box-title">1. Atomic Propositions &amp; Connectives</div>
                    <p style={{ margin: 0, fontSize: '0.82rem', color: 'var(--text-secondary)' }}>
                      An <strong>atomic proposition</strong> is a declarative claim that is strictly{' '}
                      <code>True</code> or <code>False</code> (e.g., <code>lock == 1</code>). Connectives{' '}
                      <MathFormula tex="\neg" /> (NOT), <MathFormula tex="\land" /> (AND), <MathFormula tex="\lor" />{' '}
                      (OR), <MathFormula tex="\Rightarrow" /> (IMPLIES), and <MathFormula tex="\Leftrightarrow" />{' '}
                      (IFF) compose them deterministically.
                    </p>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box">
                    <div className="panel-box-title">2. Truth-Functional Completeness</div>
                    <p style={{ margin: 0, fontSize: '0.82rem', color: 'var(--text-secondary)' }}>
                      With <MathFormula tex="n" /> Boolean variables, there are exactly <MathFormula tex="2^n" /> system
                      configurations. Unlike prose, a formal formula assigns an unambiguous bit (<code>T</code> or{' '}
                      <code>F</code>) to every single one of those <MathFormula tex="2^n" /> rows.
                    </p>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                In the mutex trace we just stepped through, our invariant sounded crystal clear—&quot;never both in{' '}
                <code>cs</code> at once&quot;—yet real engineering specs rarely stay that short. In production systems,
                major outages routinely trace back to <em>requirements ambiguity</em> rather than syntax errors. Look at
                panel A above: &quot;Reject requests if the token is expired and not cached, or the user is
                suspended.&quot; Two conscientious engineers reading the exact same sentence build two incompatible
                Boolean trees: <code>(E &amp;&amp; !C) || S</code> versus <code>E &amp;&amp; (!C || S)</code>. Under
                Reading 2, a suspended user with a fresh token slips straight through.
              </p>
              <p>
                Propositional logic eliminates that drift by treating every atomic claim—whether <code>lock == 1</code>,{' '}
                <code>p0 == cs</code>, or <code>Expired</code>—as a strict Boolean variable in{' '}
                <code>&#123;True, False&#125;</code>. Connectives bind with fixed precedence (<MathFormula tex="\neg" />{' '}
                tightest, then <MathFormula tex="\land" />, then <MathFormula tex="\lor" />, then{' '}
                <MathFormula tex="\Rightarrow" />, then <MathFormula tex="\Leftrightarrow" />), and good specification
                hygiene always parenthesizes mixed <MathFormula tex="\land" /> and <MathFormula tex="\lor" /> clauses
                explicitly so no reader has to guess.
              </p>
              <Callout kind="pitfall" title="Short-Circuit Evaluation vs. Mathematical Logic">
                In C, Rust, or Python, <code>a &amp;&amp; b</code> evaluates left-to-right and skips <code>b</code>{' '}
                when <code>a</code> is false (vital for null checks like <code>ptr != NULL &amp;&amp; ptr-&gt;len &gt; 0</code>).
                In pure propositional logic, <MathFormula tex="A \land B" /> is symmetric (<MathFormula tex="A \land B \equiv B \land A" />)
                because every atomic proposition must already be well-defined!
              </Callout>
            </>
          ),
          terms: ['Propositional Logic'],
        },
        {
          id: 'boolean-connectives-and-implication-truth',
          title: 'Implication (P ⇒ Q) & Why Vacuous Truth Powers Invariants',
          subtitle: 'An implication is a conditional contract: it ONLY breaks when the promise P holds and Q fails',
          tag: 'Theory · Truth Tables',
          fragments: 2,
          takeaway:
            'P ⇒ Q is logically identical to ¬P ∨ Q: whenever precondition P is False, the implication is vacuously True—the single falsifying row is P = True, Q = False.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.8rem' }}>
              <ImplicationTruthTableSvg />
              <div className="lab-grid-2">
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--accent-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--accent)' }}>
                      1. Why False ⇒ Anything Is True
                    </div>
                    <p style={{ margin: 0, fontSize: '0.82rem', color: 'var(--text-secondary)' }}>
                      Read <MathFormula tex="P \Rightarrow Q" /> as a service contract: &quot;If you pay (
                      <MathFormula tex="P" />), I ship (<MathFormula tex="Q" />).&quot; If you never paid (
                      <MathFormula tex="P = \text{False}" />), I did not breach the contract whether I shipped or not!
                      Thus <MathFormula tex="(\text{inCS} \Rightarrow \text{lock}=1)" /> holds vacuously whenever
                      nobody is in the Critical Section.
                    </p>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--danger-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--danger)' }}>
                      2. Implication Is NOT Equivalence (P ⇏ Q vs. Q ⇒ P)
                    </div>
                    <p style={{ margin: 0, fontSize: '0.82rem', color: 'var(--text-secondary)' }}>
                      Knowing <MathFormula tex="P \Rightarrow Q" /> tells you <strong>nothing</strong> about{' '}
                      <MathFormula tex="Q \Rightarrow P" /> (converse) or <MathFormula tex="\neg P \Rightarrow \neg Q" />{' '}
                      (inverse). Only the <strong>contrapositive</strong> <MathFormula tex="\neg Q \Rightarrow \neg P" />{' '}
                      is equivalent!
                    </p>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                Vacuous truth trips up almost everyone seeing formal specifications for the first time, yet it is the
                engine behind every guarded invariant and precondition you will write for state machines like our mutex.
                Look at the truth table above row by row: the first row (<code>T, T</code>) means the promise fired and
                was honored; the second row (<code>T, F</code>) is the lone breach; and the bottom two rows—where{' '}
                <MathFormula tex="P" /> is <code>F</code>—are marked vacuously true because the rule&apos;s trigger never
                even occurred.
              </p>
              <p>
                To see why that matters concretely, write a lock-ownership rule for our mutex:{' '}
                <code>(p0 == cs) =&gt; (lock == 1)</code>. At boot time (<code>s0</code>), <code>p0</code> is{' '}
                <code>idle</code> and <code>lock</code> is <code>0</code>. Both sides are false, so the contract holds
                vacuously—just as <code>leader_count == 1 =&gt; term &gt;= 1</code> holds vacuously on a fresh cluster at{' '}
                <code>term == 0</code>. Equally important, never confuse directional implication (<code>P =&gt; Q</code>)
                with bi-implication (<code>P &lt;=&gt; Q</code>): saying &quot;if <code>p0</code> is in <code>cs</code>,
                then <code>lock</code> is <code>1</code>&quot; does <em>not</em> forbid <code>lock == 1</code> while{' '}
                <code>p0</code> is waiting (for instance, when <code>P1</code> holds the lock!). An equivalence check{' '}
                <code>P &lt;=&gt; Q</code> requires both directions at once: <code>(P =&gt; Q) /\ (Q =&gt; P)</code>.
              </p>
              <Callout kind="invariant" title="Single Counterexample Rule for Implication">
                To prove <MathFormula tex="P \Rightarrow Q" /> is <em>false</em> (e.g., to construct a failing test case
                or model-checker counterexample), you must exhibit ONE state where <MathFormula tex="P = \text{True}" />{' '}
                AND <MathFormula tex="Q = \text{False}" /> simultaneously: <MathFormula tex="\neg(P \Rightarrow Q) \equiv P \land \neg Q" />.
              </Callout>
            </>
          ),
          terms: ['Implication (P => Q)', 'Vacuous Truth', 'Contrapositive'],
          references: [
            {
              label: 'A Mathematical Introduction to Logic (2nd ed.)',
              authors: 'Enderton, H. B.',
              venue: 'Academic Press',
              year: 2001,
            },
          ],
        },
        {
          id: 'de-morgans-laws-and-negation-hygiene',
          title: 'De Morgan’s Laws & Negating Compound Guards Without Bugs',
          subtitle: 'Step-by-step algebraic transformations used by engineers and Automated Theorem Provers alike',
          tag: 'Mechanism · Equivalence Algebra',
          fragments: 2,
          takeaway:
            'Negation flips AND to OR and OR to AND (De Morgan), and turns P ⇒ Q into P ∧ ¬Q—never distribute ¬ without flipping the connective.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
              <Derivation
                title="Negating Guards & Implications Step by Step"
                revealAllByDefault={false}
                steps={[
                  {
                    label: "De Morgan's First Law (Negated Conjunction)",
                    tex: '\\neg(A \\land B) \\;\\equiv\\; (\\neg A) \\lor (\\neg B)',
                    note: 'Saying "not (both healthy)" means at least ONE is unhealthy—crucial when inverting while(a && b) loops.',
                  },
                  {
                    label: "De Morgan's Second Law (Negated Disjunction)",
                    tex: '\\neg(A \\lor B) \\;\\equiv\\; (\\neg A) \\land (\\neg B)',
                    note: 'Saying "neither A nor B" forces BOTH to be false. A classic bug writes !(A || B) as (!A || !B), which is almost always True!',
                  },
                  {
                    label: 'Implication Rewrite',
                    tex: '(P \\Rightarrow Q) \\;\\equiv\\; (\\neg P \\lor Q)',
                    note: 'Replace implication with disjunction before pushing negation inward.',
                  },
                  {
                    label: 'Negating an Implication (Counterexample Formula)',
                    tex: '\\neg(P \\Rightarrow Q) \\;\\equiv\\; \\neg(\\neg P \\lor Q) \\;\\equiv\\; P \\land \\neg Q',
                    note: 'Applying De Morgan + double negation (¬¬P ≡ P) proves that falsifying P ⇒ Q requires P true and Q false.',
                  },
                ]}
              />
              <div className="lab-grid-2">
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--danger-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--danger)' }}>
                      Classic Guard Inversion Bug
                    </div>
                    <p style={{ margin: 0, fontSize: '0.81rem', color: 'var(--text-secondary)' }}>
                      Suppose valid states require <code>status == 200 || status == 204</code>. Raising an error on{' '}
                      <code>status != 200 || status != 204</code> is <strong>ALWAYS True</strong>! Correct De Morgan
                      inversion is <code>status != 200 &amp;&amp; status != 204</code>.
                    </p>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--ok-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--ok)' }}>
                      Contrapositive Equivalence
                    </div>
                    <p style={{ margin: 0, fontSize: '0.81rem', color: 'var(--text-secondary)' }}>
                      <MathFormula tex="(\neg Q \Rightarrow \neg P) \equiv (\neg\neg Q \lor \neg P) \equiv (\neg P \lor Q) \equiv (P \Rightarrow Q)" />.
                      Whenever proving <MathFormula tex="P \Rightarrow Q" /> directly feels awkward, flip and negate!
                    </p>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                De Morgan’s laws are not merely textbook identities—they are the exact rewrite rules executed by compiler
                optimizers, branch predictors, and Boolean Satisfiability (SAT) solvers converting arbitrary formulas
                into Conjunctive Normal Form (CNF). Step through the derivation above from top to bottom. First, pushing
                negation inside a conjunction flips <MathFormula tex="\land" /> to <MathFormula tex="\lor" />: saying
                that our two mutex processes are <em>not</em> both in <code>cs</code> means at least one of them is out
                of <code>cs</code>. Second, pushing negation inside a disjunction flips <MathFormula tex="\lor" /> to{' '}
                <MathFormula tex="\land" />: saying that neither node is healthy forces both nodes to be unhealthy.
              </p>
              <p>
                Steps 3 and 4 show how those two laws unlock negation of implications—the exact transformation a model
                checker runs when searching for a bug! Instead of checking &quot;every state obeys{' '}
                <MathFormula tex="P \Rightarrow Q" />,&quot; the solver negates the property into{' '}
                <MathFormula tex="\neg(\neg P \lor Q)" />, applies De Morgan and double negation, and searches for any
                reachable state satisfying <MathFormula tex="P \land \neg Q" />. Meanwhile, flipping and negating gives
                the contrapositive <MathFormula tex="\neg Q \Rightarrow \neg P" />, which is logically identical and
                often far cleaner to prove in practice.
              </p>
              <Callout kind="production" title="Early-Return Refactoring Rule">
                When converting nested <code>if (A &amp;&amp; B)</code> blocks into early-return guard clauses, always
                mechanically apply De Morgan: <code>if (!A || !B) return err;</code>. Doing negation &quot;by intuition&quot;
                on 3-clause conditions is a top source of authentication-bypass bugs.
              </Callout>
            </>
          ),
          terms: ["De Morgan's Laws"],
        },
        {
          id: 'check-implication-vacuous-truth',
          title: 'Diagnostic Check: Implication Negation & Vacuous Truth',
          subtitle: 'Predict → Observe → Explain',
          tag: 'Retrieval Check · Section 1.1.1',
          fragments: 0,
          takeaway:
            'Falsifying P ⇒ Q requires P = True and Q = False simultaneously; when P is False, the implication holds vacuously.',
          visual: (
            <CheckQuestion
              scenario="An Application Programming Interface (API) gateway enforces the safety rule: (retried => backoff_ms > 0). Here retried is True if a request was retried, and backoff_ms is the wait duration."
              prompt="Which single log record proves that the gateway VIOLATED this safety rule?"
              options={[
                {
                  id: 'a',
                  label: 'retried = False, backoff_ms = 0',
                  detail: 'Request succeeded on the first try with zero backoff.',
                },
                {
                  id: 'b',
                  label: 'retried = True, backoff_ms = 0',
                  detail: 'Request was retried immediately with zero backoff.',
                },
                {
                  id: 'c',
                  label: 'retried = False, backoff_ms = 250',
                  detail: 'Request was not retried, though a delay variable was set.',
                },
                {
                  id: 'd',
                  label: 'retried = True, backoff_ms = 250',
                  detail: 'Request was retried after waiting 250 ms.',
                },
              ]}
              correctId="b"
              explanation="Negating an implication gives ¬(P ⇒ Q) ≡ P ∧ ¬Q. Here P is (retried == True) and ¬Q is (backoff_ms <= 0). Option B is the ONLY row where P holds and Q fails. Options A and C have retried = False, making the rule vacuously True!"
            />
          ),
          notes: (
            <>
              <p>
                Walk through the four log rows using our counterexample formula{' '}
                <MathFormula tex="\neg(P \Rightarrow Q) \equiv P \land \neg Q" />. Here <MathFormula tex="P" /> is{' '}
                <code>retried == True</code> and <MathFormula tex="Q" /> is <code>backoff_ms &gt; 0</code>, so its
                negation <MathFormula tex="\neg Q" /> is <code>backoff_ms &lt;= 0</code>. Rows A and C both have{' '}
                <code>retried = False</code>, meaning the precondition never triggered and the rule holds vacuously even
                when <code>backoff_ms</code> is zero. Row D retries properly after waiting 250 ms, satisfying both sides.
                Only Row B pairs a retried request with zero backoff—the exact single witness that falsifies the safety
                contract.
              </p>
            </>
          ),
        },
      ],
    },
    {
      id: 'predicate-logic-quantifiers-proof-techniques',
      number: '1.1.2',
      title: 'Predicate Logic, Quantifiers, Proof Strategies & Spec vs. Impl',
      depth: 'mechanism',
      summary:
        'Scale propositional logic to parameterized collections using First-Order Logic (FOL) quantifiers (∀, ∃), avoid quantifier-order and negation-alternation traps, master direct/contrapositive/contradiction/structural-induction proofs, and separate declarative Specifications from imperative Implementations.',
      prerequisites: ['Section 1.1.1 (Propositional Logic, Implication & De Morgan)'],
      terms: [
        'First-Order Logic (FOL)',
        'Universal Quantifier (∀)',
        'Existential Quantifier (∃)',
        'Quantifier Alternation',
        'Natural Deduction',
        'Structural Induction',
        'Specification vs. Implementation',
      ],
      slides: [
        {
          id: 'quantifiers-and-finite-state-invariants',
          title: 'First-Order Logic (FOL): Quantifiers (∀, ∃) & Finite Invariants',
          subtitle: 'From fixed propositional variables to parameterized predicates over servers, locks, and array indices',
          tag: 'Theory · Predicate Logic',
          fragments: 2,
          takeaway:
            'Over a finite domain S, ∀x ∈ S, P(x) acts like a big AND (vacuously True on ∅), while ∃x ∈ S, P(x) acts like a big OR (always False on ∅).',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.8rem' }}>
              <QuantifierDomainSvg />
              <div className="lab-grid-2">
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box">
                    <div className="panel-box-title">1. Predicates Parameterize Systems of Size N</div>
                    <p style={{ margin: 0, fontSize: '0.82rem', color: 'var(--text-secondary)' }}>
                      Propositional logic cannot say &quot;no two distinct servers are leaders&quot; without hardcoding{' '}
                      <MathFormula tex="N" /> pairs. <strong>First-Order Logic (FOL)</strong> writes one clean invariant:{' '}
                      <MathFormula tex="\forall i, j \in \text{Servers}: (\text{leader}[i] \land \text{leader}[j]) \Rightarrow (i = j)" />.
                    </p>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--warn-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--warn)' }}>
                      2. Watch the Empty-Set Edge Case!
                    </div>
                    <p style={{ margin: 0, fontSize: '0.82rem', color: 'var(--text-secondary)' }}>
                      In Python/Rust, <code>all(P(x) for x in [])</code> returns <code>True</code>, and{' '}
                      <code>any(P(x) for x in [])</code> returns <code>False</code>. If a cluster shrinks to 0 nodes,{' '}
                      <MathFormula tex="\forall n \in \text{Nodes}: \text{healthy}(n)" /> passes vacuously—always guard
                      with <MathFormula tex="\text{Nodes} \neq \emptyset" /> when non-emptiness is required!
                    </p>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                Look at the two panels side by side: over any finite set of nodes{' '}
                <code>&#123;n1, n2, n3&#125;</code>, a universal claim (<MathFormula tex="\forall" />) unfolds into a
                long conjunction (<MathFormula tex="\land" />), so a single failing element like <code>n3</code> topples
                the whole formula. An existential claim (<MathFormula tex="\exists" />) unfolds into a long disjunction
                (<MathFormula tex="\lor" />), so a single witness like <code>n2</code> makes it succeed. On an empty
                domain, those unfoldings collapse to the identity elements of AND (<code>True</code>) and OR (
                <code>False</code>), which is why production assertions over empty lists must check non-emptiness
                explicitly when zero nodes should count as a failure.
              </p>
              <p>
                Just as important is pairing each quantifier with the right connective when filtering a domain. Always
                restrict <MathFormula tex="\forall" /> with implication: <code>∀x: (Active(x) =&gt; Valid(x))</code>{' '}
                leaves inactive nodes vacuously satisfied instead of demanding that every object in the universe be
                active. Conversely, always restrict <MathFormula tex="\exists" /> with conjunction:{' '}
                <code>∃x: (Active(x) /\ Leader(x))</code> demands a genuine active leader, whereas swapping in{' '}
                <code>=&gt;</code> lets any single inactive node fulfill the claim vacuously.
              </p>
              <Callout kind="pitfall" title="The ∃ + ⇒ Specification Trap">
                Writing <code>∃x: Active(x) =&gt; Leader(x)</code> is a famous formal-methods rookie error: a single
                crashed/inactive node makes the existential claim trivially True! Always pair <code>∀</code> with{' '}
                <code>⇒</code> and <code>∃</code> with <code>∧</code>.
              </Callout>
            </>
          ),
          terms: ['First-Order Logic (FOL)', 'Universal Quantifier (∀)', 'Existential Quantifier (∃)'],
          references: [
            {
              label: 'A Mathematical Introduction to Logic (2nd ed.)',
              authors: 'Enderton, H. B.',
              venue: 'Academic Press',
              year: 2001,
            },
          ],
        },
        {
          id: 'quantifier-negation-and-order-alternation',
          title: 'Quantifier Negation & Order Alternation (∀∃ vs. ∃∀)',
          subtitle: 'Swapping ∀ and ∃ changes meaning completely—and negating flips every quantifier down the chain',
          tag: 'Theory · Quantifier Hygiene',
          fragments: 2,
          takeaway:
            'Negation swaps ∀ ↔ ∃ when crossing quantifiers, and ∃y ∀x P(x,y) is strictly stronger than ∀x ∃y P(x,y) because one witness y must work for all x.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.8rem' }}>
              <QuantifierOrderSvg />
              <div className="lab-grid-2">
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box">
                    <div className="panel-box-title">1. Generalized De Morgan for Quantifiers</div>
                    <div style={{ fontSize: '0.82rem', color: 'var(--text-secondary)' }}>
                      <MathFormula tex="\neg(\forall x,\, P(x)) \;\equiv\; \exists x,\, \neg P(x)" display />
                      <MathFormula tex="\neg(\exists x,\, P(x)) \;\equiv\; \forall x,\, \neg P(x)" display />
                      <p style={{ margin: '0.25rem 0 0' }}>
                        Negating a multi-quantifier property flips <strong>every</strong> quantifier left-to-right and
                        pushes <MathFormula tex="\neg" /> onto the inner predicate.
                      </p>
                    </div>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--purple-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--purple)' }}>
                      2. Why Order Alternation Breaks Correctness
                    </div>
                    <p style={{ margin: 0, fontSize: '0.82rem', color: 'var(--text-secondary)' }}>
                      Read quantifiers as a <strong>2-player game</strong>: whoever moves first cannot see the second
                      player&apos;s choice! In <MathFormula tex="\forall r\, \exists n" />, node <code>n</code> may
                      depend on request <code>r</code>. In <MathFormula tex="\exists n\, \forall r" />, one fixed node{' '}
                      <code>n*</code> must succeed before seeing <code>r</code>.
                    </p>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                Compare the two 3×3 matrices in the figure above. In Panel A, <MathFormula tex="\forall r\,\exists n" />{' '}
                only requires <em>each row</em> to contain at least one green cell, and the winning column can change
                from row to row—that matches a sharded load balancer where <code>r1</code> goes to <code>n1</code>,{' '}
                <code>r2</code> goes to <code>n2</code>, and <code>r3</code> goes to <code>n3</code>. In Panel B,{' '}
                <MathFormula tex="\exists n\,\forall r" /> demands an entire lit-up <em>column</em>: one single node{' '}
                <code>n2</code> must handle every request simultaneously. That is strictly stronger—whenever a column
                exists, every row has a hit, yet a diagonal pattern satisfies Panel A while violating Panel B.
              </p>
              <p>
                This same distinction shows up across systems guarantees. Saying &quot;for every workload{' '}
                <code>w</code>, there exists a finite timeout <code>T(w)</code>&quot; allows big workloads to run
                longer, whereas swapping the quantifiers demands a single constant bound <code>T</code> across all
                inputs. And when you need to negate a nested specification during debugging or postmortem analysis, push{' '}
                <MathFormula tex="\neg" /> inward one quantifier at a time, flipping each <MathFormula tex="\forall" />{' '}
                to <MathFormula tex="\exists" /> and each <MathFormula tex="\exists" /> to <MathFormula tex="\forall" />:
                negating <code>∀x ∈ S, ∃y ∈ T: R(x, y)</code> produces <code>∃x ∈ S, ∀y ∈ T: ¬R(x, y)</code>.
              </p>
            </>
          ),
          terms: ['Quantifier Alternation'],
        },
        {
          id: 'natural-deduction-proof-intuition',
          title: 'Natural Deduction: Visual Rules for Building Valid Proofs',
          subtitle: 'Every connective gets an Introduction (-I) rule to build it and an Elimination (-E) rule to use it',
          tag: 'Mechanism · Proof Rules',
          fragments: 2,
          takeaway:
            'Natural deduction turns logical reasoning into a small deck of legal moves: pair -I and -E rules for ∧, ⇒, ∨, and ¬/⊥ to derive conclusions step by step without hand-waving.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.7rem' }}>
              <NaturalDeductionRulesSvg />
              <Derivation
                title="Worked Mutex Proof: (cs0 ∧ ¬(cs0 ∧ cs1)) ⊢ ¬cs1"
                revealAllByDefault={false}
                steps={[
                  {
                    label: 'Given Premises (What We Know)',
                    tex: '\\text{Premise 1: } \\text{cs}_0 \\qquad \\text{Premise 2: } \\neg(\\text{cs}_0 \\land \\text{cs}_1)',
                    note: 'Suppose P0 is inside the critical section (cs0) and our mutual-exclusion invariant holds.',
                  },
                  {
                    label: 'Open Temporary Assumption for ¬-I (RAA)',
                    tex: '[\\text{Assume: } \\text{cs}_1]',
                    note: 'Goal: show cs1 leads to a contradiction (⊥), which lets us conclude ¬cs1 via Reductio ad Absurdum.',
                  },
                  {
                    label: 'Apply ∧-I (Conjunction Introduction)',
                    tex: '\\text{cs}_0, \\; \\text{cs}_1 \\;\\vdash\\; \\text{cs}_0 \\land \\text{cs}_1',
                    note: 'Combine Premise 1 and our temporary assumption using the ∧-I rule.',
                  },
                  {
                    label: 'Apply ¬-E (Clash with Invariant)',
                    tex: '(\\text{cs}_0 \\land \\text{cs}_1), \\; \\neg(\\text{cs}_0 \\land \\text{cs}_1) \\;\\vdash\\; \\bot',
                    note: 'A formula and its negation cannot both hold, yielding contradiction ⊥.',
                  },
                  {
                    label: 'Discharge [cs1] via ¬-I (Then ⇒-I if Desired)',
                    tex: '\\text{cs}_0, \\; \\neg(\\text{cs}_0 \\land \\text{cs}_1) \\;\\vdash\\; \\neg \\text{cs}_1',
                    note: 'Because assuming cs1 produced ⊥, rule ¬-I discharges [cs1] and concludes ¬cs1. Done!',
                  },
                ]}
              />
              <div className="lab-grid-2">
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box">
                    <div className="panel-box-title">Why -I and -E Rules Feel Like Code</div>
                    <p style={{ margin: 0, fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                      Think of <code>∧-I</code> as constructing a pair <code>(a, b)</code>, <code>∧-E</code> as reading{' '}
                      <code>p.0</code>, <code>⇒-E</code> (Modus Ponens) as calling a function <code>f(a)</code>, and{' '}
                      <code>⇒-I</code> as writing <code>fn(a) =&gt; b</code>. Proof assistants like Lean 4 and Rocq (Ch. 7)
                      are literally built on this exact correspondence!
                    </p>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--danger-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--danger)' }}>
                      Never Leave an Assumption Undischarged
                    </div>
                    <p style={{ margin: 0, fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                      Every bracketed assumption <code>[A]</code> introduced during <code>⇒-I</code> or <code>¬-I</code>{' '}
                      (Reductio ad Absurdum, RAA) is only valid <em>inside</em> that sub-proof. Once the bar discharges{' '}
                      <code>[A]</code>, you may cite the conclusion (<code>A ⇒ B</code> or <code>¬A</code>), never{' '}
                      <code>A</code> itself!
                    </p>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                Truth tables tell you <em>whether</em> a formula is true on every assignment, yet they explode as soon
                as you have more than a handful of variables. Natural deduction offers a far more scalable way to reason:
                a tiny, human-readable set of inference rules where every logical connective has two balanced moves—an{' '}
                <strong>introduction rule (<code>-I</code>)</strong> that tells you how to build it, and an{' '}
                <strong>elimination rule (<code>-E</code>)</strong> that tells you how to unpack it.
              </p>
              <p>
                Read each box in the SVG above like a tiny contract: everything above the horizontal line is what you
                already have, and everything below is what you are allowed to write down next. The symbol{' '}
                <MathFormula tex="\vdash" /> simply means &quot;proves&quot; or &quot;derives,&quot; while{' '}
                <MathFormula tex="\bot" /> denotes a contradiction (falsehood). Now step through the worked mutex
                derivation underneath the diagram. We start knowing <code>cs0</code> and the invariant{' '}
                <code>¬(cs0 ∧ cs1)</code>. To prove <code>¬cs1</code>, we temporarily assume <code>cs1</code> inside a
                sub-proof, combine it with <code>cs0</code> using <code>∧-I</code>, collide head-on with the invariant
                via <code>¬-E</code> to reach <MathFormula tex="\bot" />, and discharge our temporary assumption via{' '}
                <code>¬-I</code> (Reductio ad Absurdum).
              </p>
              <p>
                That mechanical discipline is not just pen-and-paper elegance—it is the exact mental model used inside
                interactive theorem provers like Lean 4 and Rocq later in Chapter 7. Whenever an automated proof
                assistant asks you to prove a goal, it is simply asking which <code>-I</code> or <code>-E</code> rule
                bridges your current hypotheses to your target line.
              </p>
            </>
          ),
          terms: ['Natural Deduction'],
        },
        {
          id: 'four-proof-strategies-and-structural-induction',
          title: 'Four Core Proof Strategies & Structural Induction',
          subtitle: 'Direct, Contrapositive, Contradiction, and Induction over recursive trees and traces',
          tag: 'Mechanism · Proof Hygiene',
          fragments: 2,
          takeaway:
            'Choose direct or contrapositive proofs for clean implications, contradiction for impossibility bounds, and structural induction for trees, lists, and finite execution traces.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
              <Derivation
                title="Structural Induction on a Binary Expression Tree T"
                revealAllByDefault={false}
                steps={[
                  {
                    label: 'Inductive Definition of Data Structure T',
                    tex: 'T ::= \\text{Leaf}(v) \\;\\mid\\; \\text{Node}(L, R)',
                    note: 'Every tree is either a Leaf holding 1 value (0 internal nodes) or a Node combining two smaller trees L and R.',
                  },
                  {
                    label: 'Claim P(T) to Prove',
                    tex: 'P(T):\\quad \\text{leaves}(T) \\;=\\; \\text{internal}(T) + 1',
                    note: 'In any full binary tree (used for Abstract Syntax Trees and Merkle trees), leaf count exceeds internal node count by 1.',
                  },
                  {
                    label: 'Base Case: T = Leaf(v)',
                    tex: '\\text{leaves}(\\text{Leaf}(v)) = 1,\\quad \\text{internal}(\\text{Leaf}(v)) + 1 = 0 + 1 = 1 \\;\\checkmark',
                    note: 'Verify P(T) directly on every non-recursive constructor.',
                  },
                  {
                    label: 'Inductive Step: Assume P(L) and P(R), Prove P(Node(L, R))',
                    tex: '\\text{leaves}(N) = \\text{leaves}(L) + \\text{leaves}(R) = (\\text{int}(L)+1) + (\\text{int}(R)+1) = (\\text{int}(L)+\\text{int}(R)+1) + 1 = \\text{int}(N) + 1',
                    note: 'Substitute the Inductive Hypotheses P(L) and P(R) algebraically; the +1 comes from the root Node itself.',
                  },
                ]}
              />
              <div className="lab-grid-2">
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box">
                    <div className="panel-box-title">1. Direct vs. Contrapositive</div>
                    <p style={{ margin: 0, fontSize: '0.81rem', color: 'var(--text-secondary)' }}>
                      <strong>Direct:</strong> Assume <MathFormula tex="P" />, derive <MathFormula tex="Q" />.{' '}
                      <strong>Contrapositive:</strong> Assume <MathFormula tex="\neg Q" />, derive{' '}
                      <MathFormula tex="\neg P" /> (ideal when <MathFormula tex="\neg Q" /> is positive/concrete, e.g.,
                      &quot;if <MathFormula tex="n^2" /> is even, <MathFormula tex="n" /> is even&quot; proved via{' '}
                      <MathFormula tex="n" /> odd <MathFormula tex="\Rightarrow n^2" /> odd).
                    </p>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box">
                    <div className="panel-box-title">2. Proof by Contradiction</div>
                    <p style={{ margin: 0, fontSize: '0.81rem', color: 'var(--text-secondary)' }}>
                      Assume <MathFormula tex="P \land \neg Q" /> and derive an impossibility{' '}
                      <MathFormula tex="R \land \neg R" />. Essential for impossibility theorems (e.g.,
                      Fischer-Lynch-Paterson (FLP) consensus or pigeonhole bounds), though contrapositive is cleaner
                      when proving <MathFormula tex="P \Rightarrow Q" />.
                    </p>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                Natural deduction tells you which individual step is legal, while the four classic proof strategies tell
                you which overall <em>shape</em> to aim for before writing a single line. When proving{' '}
                <MathFormula tex="P \Rightarrow Q" />, try a <strong>direct proof</strong> first (corresponding to{' '}
                <code>⇒-I</code>): assume <MathFormula tex="P" /> and walk forward to <MathFormula tex="Q" />. If that
                feels stuck because <MathFormula tex="P" /> gives you an awkward negative statement (like &quot;
                <MathFormula tex="n^2" /> is not odd&quot;), pivot to the <strong>contrapositive</strong>: assume{' '}
                <MathFormula tex="\neg Q" /> and walk forward to <MathFormula tex="\neg P" />, which often hands you
                concrete algebraic structure to manipulate immediately.
              </p>
              <p>
                Reserve <strong>proof by contradiction</strong> (<code>¬-I</code> / RAA) for impossibility claims and
                existence bounds where there is no obvious constructive path from <MathFormula tex="P" /> to{' '}
                <MathFormula tex="Q" />—the classic example in distributed systems is proving no deterministic
                consensus algorithm survives even one unannounced crash in an asynchronous network. For recursive data
                structures such as Abstract Syntax Trees (ASTs), Merkle trees, linked lists, or finite execution traces,
                reach for <strong>structural induction</strong>, demonstrated in the derivation above.
              </p>
              <p>
                Keep two proof-hygiene rules taped to your monitor whenever you write an inductive step. First, never
                commit circular reasoning: assume the Inductive Hypothesis <MathFormula tex="P(L)" /> and{' '}
                <MathFormula tex="P(R)" /> <em>only</em> for strictly smaller substructures, never for the full tree{' '}
                <MathFormula tex="T" /> you are trying to prove. Second, double-check your base cases against your step:
                if the inductive step reaches back two steps (to <MathFormula tex="k - 1" /> and{' '}
                <MathFormula tex="k - 2" />), a single base case leaves a hidden gap—you must verify both{' '}
                <MathFormula tex="k = 0" /> and <MathFormula tex="k = 1" />.
              </p>
            </>
          ),
          terms: ['Structural Induction'],
          references: [
            {
              label: 'Specifying Systems: The TLA+ Language and Tools for Hardware and Software Engineers',
              authors: 'Lamport, L.',
              venue: 'Addison-Wesley',
              year: 2002,
            },
          ],
        },
        {
          id: 'spec-what-vs-impl-how',
          title: 'Specification ("What") vs. Implementation ("How")',
          subtitle: 'Never mirror loop mechanics in your specification—state the declarative contract independently',
          tag: 'Mechanism · Proof Hygiene',
          fragments: 2,
          takeaway:
            'A specification states WHAT must hold on inputs and outputs declaratively; an implementation chooses HOW to compute it efficiently—sharing bugs happens when both use the same algorithm.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
              <CodeWalkthrough
                title="Declarative Specification vs. Imperative Implementation"
                filename="sort_contract.py"
                language="python"
                code={SPEC_VS_IMPL_CODE}
                steps={[
                  {
                    title: '1. Declarative Ordering Property (WHAT)',
                    lines: [4],
                    explanation:
                      'is_sorted_spec checks adjacent pairs out[i] <= out[i+1]—zero mention of pivots, loops, swaps, or recursion.',
                    tag: 'Spec',
                  },
                  {
                    title: '2. Multiset Preservation (WHAT)',
                    lines: [5, 6, 7, 8],
                    explanation:
                      'Without same_bag, returning [] or [0, 0, 0] would satisfy ordered! A complete specification needs BOTH ordered AND permutation.',
                    tag: 'Completeness',
                  },
                  {
                    title: '3. Imperative Mechanics (HOW)',
                    lines: [12, 13, 14, 15, 16, 17, 18, 19],
                    explanation:
                      'sort_impl mutates indices in-place using shifts. We could swap in QuickSort or Timsort without changing a single character of is_sorted_spec.',
                    tag: 'Impl',
                  },
                ]}
              />
              <div className="lab-grid-2">
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--danger-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--danger)' }}>
                      Tautology Smell: &quot;Spec = Copy of Impl&quot;
                    </div>
                    <p style={{ margin: 0, fontSize: '0.81rem', color: 'var(--text-secondary)' }}>
                      If your specification repeats the exact same index arithmetic or lock-step logic as your code,
                      verifying <code>Impl == Spec</code> merely proves your code equals itself—preserving shared logic
                      bugs!
                    </p>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--ok-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--ok)' }}>
                      Under-Specified Contracts Are Dangerous Too
                    </div>
                    <p style={{ margin: 0, fontSize: '0.81rem', color: 'var(--text-secondary)' }}>
                      Checking only <code>ordered(out)</code> lets a buggy implementation drop duplicates or wipe the
                      array and still &quot;pass&quot;. Good specifications pair safety constraints with conservation
                      laws (e.g., bag equality, total balance conserved).
                    </p>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                Walk through <code>sort_contract.py</code> and notice how cleanly the two halves decouple. The top
                function, <code>is_sorted_spec</code>, expresses <em>what</em> a valid sort means using two independent
                declarative properties: adjacent elements stay non-decreasing (<code>ordered</code>), and every input
                value appears the exact same number of times in the output (<code>same_bag</code>). It never mentions
                loops, swap indices, pivots, or memory layout. That simplicity is intentional—you want a specification
                so transparent that a reviewer can verify it by eye, even if running it directly on ten million rows
                would be far too slow.
              </p>
              <p>
                Below it, <code>sort_impl</code> makes performance choices: in-place shifting with two cursors. You
                could replace insertion sort with QuickSort, Timsort, or a vectorized radix sort tomorrow without
                changing one character of the specification. That exact pattern scales straight up to production
                verification: a lock-coupled concurrent B+Tree implements the tiny mathematical spec of a sorted map{' '}
                <code>Key -&gt; Option&lt;Value&gt;</code>, and a full Raft storage engine with pipelining, snapshots,
                and Write-Ahead Log (WAL) batching satisfies the concise spec that committed log entries never diverge.
                Whenever your spec starts looking like a copy-paste of your implementation, pause—you are about to
                prove your code equals itself, bugs included.
              </p>
            </>
          ),
          terms: ['Specification vs. Implementation'],
        },
        {
          id: 'check-quantifier-alternation',
          title: 'Diagnostic Check: Negating Nested Quantifiers',
          subtitle: 'Predict → Observe → Explain',
          tag: 'Retrieval Check · Section 1.1.2',
          fragments: 0,
          takeaway:
            'Negating ∀r ∈ Requests, ∃n ∈ Nodes: Acked(r, n) yields ∃r ∈ Requests, ∀n ∈ Nodes: ¬Acked(r, n)—at least one request was acknowledged by zero nodes.',
          visual: (
            <CheckQuestion
              scenario="A distributed storage team writes the availability requirement: ∀r ∈ Requests, ∃n ∈ Nodes: Acked(r, n) (every request is acknowledged by at least one node)."
              prompt="What is the exact logical negation—i.e., what minimal evidence constitutes a violation of this requirement?"
              options={[
                {
                  id: 'a',
                  label: '∃r ∈ Requests, ∀n ∈ Nodes: ¬Acked(r, n)',
                  detail: 'There exists at least one request that was acknowledged by NO node at all.',
                },
                {
                  id: 'b',
                  label: '∀r ∈ Requests, ∃n ∈ Nodes: ¬Acked(r, n)',
                  detail: 'Every request failed to receive an acknowledgment from at least one node.',
                },
                {
                  id: 'c',
                  label: '∀r ∈ Requests, ∀n ∈ Nodes: ¬Acked(r, n)',
                  detail: 'Every single request was ignored by every single node in the cluster.',
                },
                {
                  id: 'd',
                  label: '∃r ∈ Requests, ∃n ∈ Nodes: ¬Acked(r, n)',
                  detail: 'Some request was not acknowledged by some node.',
                },
              ]}
              correctId="a"
              explanation="Push ¬ inward through each quantifier using Generalized De Morgan: ¬(∀r, ∃n: Acked(r, n)) ≡ ∃r, ¬(∃n: Acked(r, n)) ≡ ∃r, ∀n: ¬Acked(r, n). Option B/D only show some node didn't ack (normal in replication!), and Option C is far too strong."
            />
          ),
          notes: (
            <>
              <p>
                Apply Generalized De Morgan mechanically from left to right to verify why Option A is the exact
                negation. Pushing <MathFormula tex="\neg" /> past <MathFormula tex="\forall r" /> turns it into{' '}
                <MathFormula tex="\exists r" />; pushing it past <MathFormula tex="\exists n" /> turns it into{' '}
                <MathFormula tex="\forall n" />; and finally it lands on <code>Acked(r, n)</code> as{' '}
                <code>¬Acked(r, n)</code>. In plain English, you only need one dropped request <code>r*</code> that
                every single node failed to acknowledge to refute a Service-Level Agreement (SLA) of{' '}
                <code>∀r ∃n</code>. Options B and D merely describe normal partial replication where a replica is busy
                or down, while Option C demands a total cluster blackout—far stronger than what a violation requires.
              </p>
            </>
          ),
        },
      ],
    },
  ],
};
