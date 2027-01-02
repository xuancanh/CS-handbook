import type { Topic } from '@/types/content';
import { Callout } from '@/components/Callout';
import { CheckQuestion, Fragment, MathFormula, MetricChart, SequenceDiagram } from '@/primitives';

function BuchiAutomatonSvg() {
  return (
    <svg
      viewBox="0 0 760 220"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 760, margin: '0 auto' }}
      role="img"
      aria-label="Nondeterministic Buchi automaton recognizing FG p (eventually always p) showing why no deterministic Buchi automaton exists"
    >
      <defs>
        <marker id="baArr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--text-muted)" />
        </marker>
        <marker id="baOk" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--ok)" />
        </marker>
      </defs>

      {/* Left panel: NBA for GF ack (infinitely often ack) */}
      <rect x="14" y="16" width="352" height="184" rx="10" fill="var(--bg-subtle)" stroke="var(--border-strong)" />
      <text x="190" y="40" textAnchor="middle" fontSize="12.5" fontWeight="700" fill="var(--accent)">
        DBA for □◇ ack (&quot;infinitely often ack&quot;)
      </text>
      <line x1="48" y1="120" x2="94" y2="120" stroke="var(--accent)" strokeWidth="2" markerEnd="url(#baArr)" />
      <path d="M 110 92 C 92 48, 148 48, 130 92" fill="none" stroke="var(--text-muted)" strokeWidth="1.6" markerEnd="url(#baArr)" />
      <text x="120" y="57" textAnchor="middle" fontSize="10.5" fontFamily="var(--font-mono)" fill="var(--text)">¬ack</text>
      <path d="M 146 112 Q 190 88 234 112" fill="none" stroke="var(--ok)" strokeWidth="1.8" markerEnd="url(#baOk)" />
      <text x="190" y="92" textAnchor="middle" fontSize="10.5" fontFamily="var(--font-mono)" fill="var(--ok)">ack</text>
      <path d="M 234 128 Q 190 152 146 128" fill="none" stroke="var(--text-muted)" strokeWidth="1.6" markerEnd="url(#baArr)" />
      <text x="190" y="158" textAnchor="middle" fontSize="10.5" fontFamily="var(--font-mono)" fill="var(--text-muted)">¬ack</text>
      <path d="M 250 92 C 232 48, 288 48, 270 92" fill="none" stroke="var(--ok)" strokeWidth="1.8" markerEnd="url(#baOk)" />
      <text x="260" y="57" textAnchor="middle" fontSize="10.5" fontFamily="var(--font-mono)" fill="var(--ok)">ack</text>
      <circle cx="120" cy="120" r="24" fill="var(--accent-soft)" stroke="var(--accent)" strokeWidth="2" />
      <text x="120" y="124" textAnchor="middle" fontSize="12" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--accent)">q0</text>
      <circle cx="260" cy="120" r="24" fill="var(--ok-soft)" stroke="var(--ok)" strokeWidth="2" />
      <circle cx="260" cy="120" r="19" fill="none" stroke="var(--ok)" strokeWidth="1.4" />
      <text x="260" y="124" textAnchor="middle" fontSize="12" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--ok)">q1</text>
      <text x="190" y="185" textAnchor="middle" fontSize="10.5" fill="var(--text-muted)">
        Accepts iff q1 is visited INFINITELY many times!
      </text>

      {/* Right panel: NBA for FG p (eventually always p) */}
      <rect x="394" y="16" width="352" height="184" rx="10" fill="var(--bg-subtle)" stroke="var(--purple-border)" />
      <text x="570" y="40" textAnchor="middle" fontSize="12.5" fontWeight="700" fill="var(--purple)">
        NBA for ◇□ p (&quot;eventually always p&quot;)
      </text>
      <line x1="428" y1="120" x2="474" y2="120" stroke="var(--purple)" strokeWidth="2" markerEnd="url(#baArr)" />
      <path d="M 490 92 C 472 48, 528 48, 510 92" fill="none" stroke="var(--text-muted)" strokeWidth="1.6" markerEnd="url(#baArr)" />
      <text x="500" y="57" textAnchor="middle" fontSize="10.5" fontFamily="var(--font-mono)" fill="var(--text)">true</text>
      <line x1="526" y1="120" x2="612" y2="120" stroke="var(--purple)" strokeWidth="2" markerEnd="url(#baArr)" />
      <text x="569" y="109" textAnchor="middle" fontSize="10.5" fontFamily="var(--font-mono)" fill="var(--purple)">p (guess!)</text>
      <path d="M 630 92 C 612 48, 668 48, 650 92" fill="none" stroke="var(--ok)" strokeWidth="1.8" markerEnd="url(#baOk)" />
      <text x="640" y="57" textAnchor="middle" fontSize="10.5" fontFamily="var(--font-mono)" fill="var(--ok)">p</text>
      <circle cx="500" cy="120" r="24" fill="var(--purple-soft)" stroke="var(--purple)" strokeWidth="2" />
      <text x="500" y="124" textAnchor="middle" fontSize="12" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--purple)">s0</text>
      <circle cx="640" cy="120" r="24" fill="var(--ok-soft)" stroke="var(--ok)" strokeWidth="2" />
      <circle cx="640" cy="120" r="19" fill="none" stroke="var(--ok)" strokeWidth="1.4" />
      <text x="640" y="124" textAnchor="middle" fontSize="12" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--ok)">s1</text>
      <text x="570" y="185" textAnchor="middle" fontSize="10.5" fill="var(--danger)" fontWeight="600">
        NO Deterministic Büchi Automaton can recognize ◇□ p!
      </text>
    </svg>
  );
}

export const buchiAutomataAndLtlTopic: Topic = {
  id: 'buchi-automata-and-ltl',
  number: '2.3',
  title: 'ω-Regular Languages & Büchi Automata for LTL Verification',
  summary:
    'Extend finite automata to infinite execution traces Σ^ω, see why DBA ⊊ NBA breaks Rabin–Scott determinization, and trace on-the-fly LTL model checking via lasso emptiness.',
  status: 'ready',
  sections: [
    {
      id: 'omega-regular-and-buchi',
      number: '2.5',
      title: 'Infinite Words Σ^ω, Büchi Acceptance & Determinism Fails',
      depth: 'internals',
      summary: 'Model servers, kernels, and hardware circuits that never halt — where acceptance means visiting F infinitely often.',
      terms: ['ω-word', 'Σ^ω', 'Büchi automaton', 'NBA vs DBA', 'Lasso run uv^ω'],
      slides: [
        {
          id: 'toc-02-buchi-primer',
          title: 'Why Finite-Word DFAs Cannot Verify Running Systems',
          subtitle: 'Operating systems, routers, and distributed consensus protocols are meant to run FOREVER.',
          tag: 'Primer',
          fragments: 1,
          takeaway: 'A Büchi automaton accepts an infinite word w ∈ Σ^ω iff some run visits accepting set F infinitely many times.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.8rem' }}>
              <div className="lab-grid-2">
                <div className="panel-box" style={{ minWidth: 0 }}>
                  <div className="panel-box-title">Safety (&quot;Nothing Bad Ever Happens&quot;)</div>
                  <p style={{ margin: 0, fontSize: '0.84rem', color: 'var(--text-secondary)' }}>
                    Example: <em>&quot;Two threads never enter the critical section together.&quot;</em> Violated by a{' '}
                    <strong>finite</strong> bad prefix!
                  </p>
                </div>
                <div className="panel-box" style={{ minWidth: 0 }}>
                  <div className="panel-box-title">Liveness (&quot;Something Good Eventually Happens&quot;)</div>
                  <p style={{ margin: 0, fontSize: '0.84rem', color: 'var(--text-secondary)' }}>
                    Example: <em>&quot;Every request is eventually acknowledged.&quot;</em> No finite prefix can ever
                    violate it — only an <strong>infinite</strong> trace starving the request violates it!
                  </p>
                </div>
              </div>
              <Fragment index={1}>
                <div className="panel-box">
                  <div className="panel-box-title">Büchi Acceptance Condition (1962)</div>
                  <MathFormula
                    display
                    tex={'\\operatorname{Inf}(\\rho) = \\{ q \\in Q \\mid q \\text{ occurs infinitely often in run } \\rho \\}, \\qquad \\operatorname{Inf}(\\rho) \\cap F \\neq \\emptyset'}
                  />
                  <div style={{ marginTop: '0.35rem', fontSize: '0.82rem', color: 'var(--text-muted)' }}>
                    <span className="mono">w ∈ Σ^ω</span> is an infinite sequence <span className="mono">a₀ a₁ a₂ …</span>;{' '}
                    <span className="mono">ρ = q₀ q₁ q₂ …</span> is a valid state run on <span className="mono">w</span>.
                  </div>
                </div>
              </Fragment>
            </div>
          ),
          notes: (
            <p>
              J. Richard Büchi invented these automata in 1962 to decide monadic second-order logic on natural numbers
              (<strong>S1S</strong>). Thirty years later, they became the engine of industrial hardware and protocol
              model checkers (SPIN, Spot, NuSMV) because every <strong>Linear Temporal Logic (LTL)</strong> formula
              compiles cleanly into a Nondeterministic Büchi Automaton (<strong>NBA</strong>)!
            </p>
          ),
        },
        {
          id: 'toc-02-buchi-svg',
          title: 'Shocking Twist: Deterministic Büchi ⊊ Nondeterministic Büchi!',
          subtitle: 'Unlike finite words where DFA ≡ NFA, Büchi determinization is strictly impossible for ◇□ p.',
          tag: 'Visual Guide',
          takeaway: 'NBA = ω-regular languages, whereas DBA is STRICTLY weaker — Rabin/Parity/Muller automata are needed for determinism!',
          visual: <BuchiAutomatonSvg />,
          notes: (
            <div>
              <p>
                Compare the two panels side by side:
              </p>
              <ul>
                <li>
                  <strong>Left (□◇ ack):</strong> &quot;Always eventually ack&quot; — deterministic! Just visit{' '}
                  <span className="mono">q1</span> whenever <span className="mono">ack</span> arrives.
                </li>
                <li>
                  <strong>Right (◇□ p):</strong> &quot;Eventually p holds forever&quot; (only finitely many{' '}
                  <span className="mono">¬p</span>s). The NBA sits in <span className="mono">s0</span> and guesses the
                  moment after the very last <span className="mono">¬p</span> to jump to <span className="mono">s1</span>.
                </li>
              </ul>
              <p>
                <strong>Proof no DBA accepts ◇□ p:</strong> Assume a DBA <span className="mono">D</span> does. Feed{' '}
                <span className="mono">pⁿ¹</span> until <span className="mono">D</span> visits <span className="mono">F</span>{' '}
                (it must, since <span className="mono">p^ω ∈ L</span>!). Then feed one <span className="mono">¬p</span>.
                Repeat forever! By pigeonhole, the resulting infinite word has infinitely many <span className="mono">¬p</span>s
                (so NOT in ◇□ p) yet visits <span className="mono">F</span> infinitely often — contradiction!
              </p>
            </div>
          ),
        },
        {
          id: 'toc-02-lasso-emptiness',
          title: 'Worked Example: Ultimately Periodic Lasso Words u · v^ω',
          subtitle: 'A finite-state NBA is nonempty iff it contains a finite "lasso" (stem u leading to an accepting cycle v).',
          tag: 'Worked Example',
          visual: (
            <div className="panel-box">
              <div className="panel-box-title">The Fundamental Emptiness Theorem for NBAs</div>
              <MathFormula
                display
                tex={'L_\\omega(B) \\neq \\emptyset \\iff \\exists q_f \\in F:\\; (q_0 \\xrightarrow{u} q_f) \\;\\land\\; (q_f \\xrightarrow{v^+} q_f)'}
              />
              <div className="kv-list" style={{ marginTop: '0.55rem' }}>
                <div className="kv-row">
                  <strong className="mono">Stem u</strong>
                  <span>Finite path from start state <span className="mono">q₀</span> to some accepting state <span className="mono">q_f ∈ F</span>.</span>
                </div>
                <div className="kv-row">
                  <strong className="mono">Loop v (|v| ≥ 1)</strong>
                  <span>Nonempty cycle starting and ending at <span className="mono">q_f</span>.</span>
                </div>
                <div className="kv-row">
                  <strong className="mono">Counterexample</strong>
                  <span>Unrolling yields the finite-representation infinite trace <span className="mono">u · v · v · v · … = u v^ω</span>!</span>
                </div>
              </div>
            </div>
          ),
          notes: (
            <p>
              Even though <span className="mono">L_ω(B)</span> contains <em>uncountably many</em> infinite words,
              checking whether it is empty reduces to pure graph reachability! Either run <strong>Nested DFS</strong>{' '}
              (low memory, SPIN) or <strong>Tarjan&apos;s SCC</strong> looking for a reachable nontrivial strongly
              connected component containing at least one state of <span className="mono">F</span> — linear time{' '}
              <span className="mono">O(|V| + |E|)</span>!
            </p>
          ),
        },
        {
          id: 'toc-02-check-buchi',
          title: 'Quick Check: Büchi Acceptance vs. Finite-Word Acceptance',
          tag: 'Check',
          visual: (
            <CheckQuestion
              prompt="An infinite trace w ∈ {a, b}^ω visits an accepting state q_f ∈ F exactly 1,000,000 times and then stays forever in non-accepting state q_trap. Does the Büchi automaton accept w?"
              options={[
                { id: 'a', label: 'No — 1,000,000 is finite, so Inf(ρ) ∩ F = ∅.' },
                { id: 'b', label: 'Yes — visiting F once is sufficient.' },
                { id: 'c', label: 'Yes — visiting F more than |Q| times guarantees acceptance.' },
                { id: 'd', label: 'Undefined — Büchi automata only accept periodic words.' },
              ]}
              correctId="a"
              explanation="Büchi acceptance requires visiting F INFINITELY often. Any finite number of visits — even a trillion — still leaves Inf(ρ) ∩ F = ∅, so the run rejects."
            />
          ),
          notes: (
            <p>
              That strictness is what lets Büchi automata express liveness properties like &quot;the system never stops
              making progress&quot;: stalling even after a billion successful requests still fails acceptance.
            </p>
          ),
        },
      ],
    },
    {
      id: 'ltl-model-checking-sota',
      number: '2.6',
      title: 'LTL Model Checking, Complementation & 2024–2026 SOTA',
      depth: 'sota',
      summary: 'Negate the spec, build the product automaton, hunt for a lasso bug — and survey modern ω-automata tooling.',
      terms: ['LTL model checking', 'Product emptiness', 'Safra construction', 'Parity automaton', 'Spot / HOA format'],
      slides: [
        {
          id: 'toc-02-ltl-sequence',
          title: 'On-the-Fly LTL Model Checking Pipeline',
          subtitle: 'To prove system M satisfies property φ, search for a trace that satisfies M ∧ ¬φ.',
          tag: 'Protocol',
          visual: (
            <SequenceDiagram
              title="Automata-Theoretic LTL Model Checking (Vardi–Wolper, 1986)"
              actors={[
                { id: 'sys', label: 'System Model M', sublabel: 'Kripke / FSM' },
                { id: 'spec', label: 'Negated Spec ¬φ', sublabel: 'LTL → NBA' },
                { id: 'prod', label: 'Product M × B_¬φ', sublabel: 'On-the-fly' },
                { id: 'chk', label: 'SCC / Nested DFS', sublabel: 'O(|V|+|E|)' },
              ]}
              steps={[
                {
                  from: 'spec',
                  to: 'spec',
                  label: 'Translate ¬φ → B_¬φ',
                  detail: 'Compile the negation of the desired LTL property into an NBA accepting every BAD trace. Worst-case size is 2^|φ| (small since specs are short).',
                  cost: 'O(2^|φ|)',
                },
                {
                  from: 'sys',
                  to: 'prod',
                  label: 'Synchronize transitions',
                  detail: 'Pair system states with Büchi states on-the-fly without materializing unreachable combinations.',
                  kind: 'normal',
                },
                {
                  from: 'prod',
                  to: 'chk',
                  label: 'Search for accepting lasso',
                  detail: 'Look for a reachable cycle containing a state from Q_M × F_¬φ.',
                  cost: 'linear',
                },
                {
                  from: 'chk',
                  to: 'sys',
                  label: 'Empty ⇒ PROVEN; Lasso ⇒ BUG!',
                  detail: 'If no lasso exists, M ⊨ φ holds for ALL infinite executions! Otherwise output the concrete finite lasso u·v^ω as a debugger counterexample.',
                  kind: 'return',
                },
              ]}
            />
          ),
          notes: (
            <p>
              This <strong>Vardi–Wolper construction</strong> is one of the most celebrated applications of automata
              theory in engineering history. Note the clean sibling boundary: in our <strong>Formal Methods</strong>{' '}
              book, you apply TLA+ and Iris CSL to specify distributed protocols; here in <strong>TOC</strong>, we own
              the ω-automata machinery underneath the model checker!
            </p>
          ),
        },
        {
          id: 'toc-02-complementation-chart',
          title: 'The Cost of Büchi Complementation & Determinization',
          subtitle: 'Even though NBAs are closed under complement, the state blowup jumps from 2ⁿ (finite) to n! (infinite)!',
          tag: 'Complexity',
          visual: (
            <MetricChart
              title="Worst-Case Automaton Blowup (n = 8 States)"
              defaultScale="log"
              items={[
                { label: 'DFA Complement (F → Q\\F)', sublabel: 'O(n)', value: 8, displayValue: '8', tone: 'ok' },
                { label: 'NFA → DFA (Rabin–Scott)', sublabel: '2ⁿ', value: 256, displayValue: '256', tone: 'accent' },
                { label: 'NBA Complement Lower Bound', sublabel: 'Ω((0.76n)ⁿ)', value: 18500, displayValue: '~1.8×10⁴', tone: 'warn' },
                { label: 'Safra / Piterman Determinization', sublabel: 'O((n!)²) → Parity', value: 1625702400, displayValue: '≈1.6×10⁹', tone: 'danger' },
              ]}
              footnote="Log₁₀ scale. Modern tools avoid explicit Safra determinization whenever possible, using Rank/Schewe complementation or semi-deterministic (LDBA) reductions."
            />
          ),
          notes: (
            <p>
              Büchi complementation is famously tricky — Safra&apos;s 1988 construction earned the Gödel-level acclaim of
              the field by turning an <span className="mono">n</span>-state NBA into a deterministic Rabin/Parity
              automaton of size <span className="mono">2^{'O(n log n)'}</span>. For decades, researchers tightened the
              exponent down to <span className="mono">≈ (0.76n)ⁿ</span> (Yan 2008 / Schewe 2009).
            </p>
          ),
        },
        {
          id: 'toc-02-buchi-sota',
          title: '2024–2026 SOTA: Spot 2.x, LDBAs & Reactive Synthesis',
          subtitle: 'How modern ω-automata engines handle real industrial specs cleanly.',
          tag: 'SOTA',
          visual: (
            <div className="lab-grid-2">
              <Callout kind="research" title="Spot 2.x, HOA Format & Generalized Acceptance">
                Modern libraries like <strong>Spot</strong> (Duret-Lutz et al.) exchange ω-automata in the standard{' '}
                <strong>Hanoi Omega-Automata (HOA)</strong> format using <em>Transition-based Generalized Büchi
                Automata (TGBA)</em> and <strong>Parity</strong> acceptance, shrinking state counts by 10×–100× over
                textbook state-based NBAs via simulation-quotient minimization.
              </Callout>
              <Callout kind="production" title="Probabilistic Model Checking & Synthesis">
                For Markov Decision Processes (<strong>Storm</strong> / <strong>PRISM</strong>) and hardware reactive
                synthesis (<strong>Strix</strong>, <strong>SYNTCOMP</strong> winners), engines avoid full Safra trees
                using <strong>Limit-Deterministic Büchi Automata (LDBAs)</strong> and incremental parity-game solvers
                (Zielonka / tangle learning).
              </Callout>
            </div>
          ),
          notes: (
            <p>
              If you ever touch formal verification, remember this arc: finite-word DFAs minimize uniquely in{' '}
              <span className="mono">O(n log n)</span> via Hopcroft, while infinite-word NBAs do <em>not</em> have a
              unique minimal canonical form (minimizing NBAs is <strong>PSPACE-complete</strong>!). Next in{' '}
              <strong>Chapter 3</strong>, we climb one rung up the Chomsky Hierarchy from finite states to{' '}
              <strong>stack memory</strong>: CFGs, PDAs, CYK, Earley, and real-world ReDoS traps.
            </p>
          ),
        },
        {
          id: 'toc-02-check-ltl-negate',
          title: 'Quick Check: Why Model Checkers Negate the Specification',
          tag: 'Check',
          visual: (
            <CheckQuestion
              prompt="To prove that EVERY infinite execution of system M satisfies LTL formula φ, why does a model checker build B_¬φ and test L_ω(M × B_¬φ) = ∅ instead of building B_φ?"
              options={[
                { id: 'a', label: 'Because B_φ is always uncomputable for LTL formulas.' },
                { id: 'b', label: 'Because nested DFS only finds finite counterexamples.' },
                { id: 'c', label: 'Because negating φ always makes the automaton deterministic.' },
                { id: 'd', label: 'Because testing language inclusion L(M) ⊆ L(φ) is equivalent to testing L(M) ∩ L(¬φ) = ∅ — which avoids complementing the huge system M!' },
              ]}
              correctId="d"
              explanation="Set theory: L(M) ⊆ L(φ) ⇔ L(M) \\ L(φ) = ∅ ⇔ L(M) ∩ L(¬φ) = ∅. Complementing a 10-character LTL formula ¬φ is trivial (just push ¬ inward!), whereas complementing a billion-state system automaton would be catastrophic."
            />
          ),
          notes: (
            <p>
              Flipping inclusion into intersection-with-complement is one of the highest-leverage tricks in computer
              science — we saw it for firewall policy checks in Chapter 1, and here it scales LTL verification to
              real-world chip designs!
            </p>
          ),
        },
      ],
    },
  ],
};
