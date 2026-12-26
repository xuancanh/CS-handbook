import type { Topic } from '@/types/content';
import { Callout } from '@/components/Callout';
import {
  CheckQuestion,
  CodeWalkthrough,
  Derivation,
  Fragment,
  MathFormula,
} from '@/primitives';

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
      <text x="207" y="136" textAnchor="middle" fontSize="10.2" fontWeight="700" fill="var(--danger)">
        One counterexample n3 falsifies ∀x ∈ S, P(x)
      </text>
      <text x="207" y="154" textAnchor="middle" fontSize="9.6" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        Empty domain S = ∅  ⇒  ∀x ∈ ∅, P(x) is VACUOUSLY TRUE (AND identity = True)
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
      <text x="613" y="136" textAnchor="middle" fontSize="10.2" fontWeight="700" fill="var(--ok)">
        One witness n2 satisfies ∃x ∈ S, P(x)
      </text>
      <text x="613" y="154" textAnchor="middle" fontSize="9.6" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        Empty domain S = ∅  ⇒  ∃x ∈ ∅, P(x) is ALWAYS FALSE (OR identity = False)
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
    'Build formal reasoning from Boolean connectives and implication vacuous truth through De Morgan negation, First-Order Logic (FOL) quantifier alternation, structural induction, and distinguishing Specification ("what") from Implementation ("how").',
  status: 'ready',
  sections: [
    {
      id: 'propositional-logic-connectives-truth-tables',
      number: '1.1.1',
      title: 'Propositional Logic, Implication Truth Tables & De Morgan’s Laws',
      depth: 'concept',
      summary:
        'Eliminate natural-language specification drift using propositional connectives, master vacuous truth in implication (P => Q), negate compound guards accurately via De Morgan’s Laws, and isolate implication counterexamples.',
      prerequisites: [],
      terms: [
        'Propositional Logic',
        'Implication (P => Q)',
        'Vacuous Truth',
        "De Morgan's Laws",
        'Contrapositive',
      ],
      slides: [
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
                In production engineering, major outages routinely trace back to <em>requirements ambiguity</em> rather
                than syntax errors. Consider a security policy written in prose: &quot;Reject requests if the token is
                expired and not cached, or the user is suspended.&quot; Two engineers reading the exact same sentence
                produce two different Boolean trees: <code>(E &amp;&amp; !C) || S</code> vs. <code>E &amp;&amp; (!C || S)</code>.
              </p>
              <p>
                Propositional logic treats every atomic claim as a variable in <code>&#123;True, False&#125;</code> and
                binds connectives with strict precedence (<MathFormula tex="\neg" /> tightest, then{' '}
                <MathFormula tex="\land" />, then <MathFormula tex="\lor" />, then <MathFormula tex="\Rightarrow" />,
                then <MathFormula tex="\Leftrightarrow" />)—and best practice in specs is to parenthesize mixed{' '}
                <MathFormula tex="\land" />/<MathFormula tex="\lor" /> explicitly.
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
                      Read <MathFormula tex="P \Rightarrow Q" /> as a service contract: &quot;If you pay ($P$), I ship
                      ($Q$).&quot; If you never paid (<MathFormula tex="P = \text{False}" />), I did not breach the
                      contract whether I shipped or not! Thus <MathFormula tex="(\text{inCS} \Rightarrow \text{lock}=1)" />{' '}
                      holds vacuously whenever nobody is in the Critical Section.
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
                engine behind every guarded invariant and precondition:
              </p>
              <ul>
                <li>
                  <strong>Guarded invariants:</strong> Suppose an invariant says{' '}
                  <code>leader_count == 1 =&gt; term &gt;= 1</code>. At boot time (<code>term == 0, leader_count == 0</code>),
                  the antecedent is <code>False</code>, so the invariant is vacuously <code>True</code>.
                </li>
                <li>
                  <strong>Equivalence equivalence check:</strong> Never confuse <code>P =&gt; Q</code> (&quot;if P then
                  Q&quot;) with <code>P &lt;=&gt; Q</code> (&quot;P if and only if Q&quot;).{' '}
                  <code>P &lt;=&gt; Q</code> requires <code>(P =&gt; Q) /\ (Q =&gt; P)</code>.
                </li>
              </ul>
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
                into Conjunctive Normal Form (CNF).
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
                Notice how cleanly the implication contract isolates bugs: <code>retried = False</code> never breaks{' '}
                <code>retried =&gt; backoff_ms &gt; 0</code>, even if <code>backoff_ms = 0</code>. Only{' '}
                <code>retried = True</code> with <code>backoff_ms &lt;= 0</code> falsifies it.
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
                Notice why <code>∀</code> pairs naturally with <code>=&gt;</code> while <code>∃</code> pairs naturally
                with <code>/\</code> when restricting domains:
              </p>
              <ul>
                <li>
                  <strong>Correct ∀ domain restriction:</strong>{' '}
                  <code>∀x: (Active(x) =&gt; Valid(x))</code>. Why NOT <code>/\</code>? Because{' '}
                  <code>∀x: (Active(x) /\ Valid(x))</code> would claim <em>every</em> entity in the universe is active!
                </li>
                <li>
                  <strong>Correct ∃ domain restriction:</strong>{' '}
                  <code>∃x: (Active(x) /\ Leader(x))</code>. Why NOT <code>=&gt;</code>? Because if ANY inactive node{' '}
                  <code>x0</code> exists, <code>Active(x0) =&gt; Leader(x0)</code> is vacuously True, falsely satisfying{' '}
                  <code>∃x</code>!
                </li>
              </ul>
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
                Quantifier alternation is everywhere in systems definitions. For example:
              </p>
              <ul>
                <li>
                  <strong>Uniform vs. Pointwise Convergence / Termination:</strong> &quot;For every workload{' '}
                  <code>w</code>, there exists a timeout <code>T(w)</code>&quot; (<MathFormula tex="\forall w\, \exists T" />)
                  allows larger workloads to take longer; &quot;There exists a single global bound <code>T</code> for
                  all workloads&quot; (<MathFormula tex="\exists T\, \forall w" />) demands constant-time completion.
                </li>
                <li>
                  <strong>Negating nested specs:</strong> Negating{' '}
                  <code>∀x ∈ S: ∃y ∈ T: R(x, y)</code> yields <code>∃x ∈ S: ∀y ∈ T: ¬R(x, y)</code>—&quot;there is some{' '}
                  <code>x</code> for which NO <code>y</code> works.&quot;
                </li>
              </ul>
            </>
          ),
          terms: ['Quantifier Alternation'],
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
                <strong>Proof Hygiene Checklist:</strong>
              </p>
              <ul>
                <li>
                  <strong>Never assume what you are proving:</strong> In an inductive step, only assume{' '}
                  <MathFormula tex="P(L)" /> and <MathFormula tex="P(R)" /> for <em>strictly smaller</em> subtrees
                  (or <MathFormula tex="P(k)" /> to prove <MathFormula tex="P(k+1)" />), never <MathFormula tex="P(T)" />.
                </li>
                <li>
                  <strong>Watch off-by-one base cases:</strong> If your inductive step relies on{' '}
                  <MathFormula tex="k - 1" /> and <MathFormula tex="k - 2" /> (strong induction), you need{' '}
                  <em>two</em> base cases (<MathFormula tex="k = 0" /> and <MathFormula tex="k = 1" />).
                </li>
              </ul>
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
                In formal verification, you want a <strong>maximally simple specification</strong> (easy to inspect by
                humans, maybe too slow to run on 10 million elements) paired with a <strong>fast implementation</strong>:
              </p>
              <ul>
                <li>
                  <strong>Database B-Tree vs. Sorted Map Spec:</strong> The spec is a pure mathematical map{' '}
                  <code>Key -&gt; Option&lt;Value&gt;</code>; the implementation is a lock-coupled concurrent B+Tree.
                </li>
                <li>
                  <strong>Raft Log Spec vs. Production Storage:</strong> The spec says &quot;committed logs never diverge
                  at any index&quot;; the implementation handles pipelined AppendEntries Remote Procedure Calls (RPCs),
                  snapshots, and Write-Ahead Log (WAL) batching.
                </li>
              </ul>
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
                Notice how useful this mechanical negation rule is during incident postmortems: to prove a Service-Level
                Agreement (SLA) of <code>∀r ∃n</code> failed, you only need ONE dropped request <code>r*</code> that
                no node acknowledged!
              </p>
            </>
          ),
        },
      ],
    },
  ],
};
