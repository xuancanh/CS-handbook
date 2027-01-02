import type { Topic } from '@/types/content';
import { Callout } from '@/components/Callout';
import { CheckQuestion, Derivation, Fragment, MathFormula, StateTrace } from '@/primitives';

function ComplexityInclusionSvg() {
  const classes = [
    { label: 'AC^0', sub: 'const depth', x: 26, y: 112, w: 68, h: 48, fill: 'var(--teal-soft)', stroke: 'var(--teal)' },
    { label: 'NC^1', sub: 'O(log n)', x: 108, y: 112, w: 68, h: 48, fill: 'var(--teal-soft)', stroke: 'var(--teal)' },
    { label: 'L', sub: 'log space', x: 190, y: 112, w: 58, h: 48, fill: 'var(--ok-soft)', stroke: 'var(--ok)' },
    { label: 'NL=coNL', sub: 'nondet log', x: 262, y: 112, w: 78, h: 48, fill: 'var(--ok-soft)', stroke: 'var(--ok)' },
    { label: 'P', sub: 'poly time', x: 354, y: 112, w: 58, h: 48, fill: 'var(--accent-soft)', stroke: 'var(--accent)' },
    { label: 'NP / coNP', sub: 'verifiers', x: 426, y: 112, w: 84, h: 48, fill: 'var(--purple-soft)', stroke: 'var(--purple)' },
    { label: 'PH', sub: 'alt quant', x: 524, y: 112, w: 62, h: 48, fill: 'var(--purple-soft)', stroke: 'var(--purple)' },
    { label: 'PSPACE', sub: '=NPSPACE', x: 600, y: 112, w: 82, h: 48, fill: 'var(--warn-soft)', stroke: 'var(--warn)' },
    { label: 'EXP', sub: '2^poly(n)', x: 696, y: 112, w: 62, h: 48, fill: 'var(--danger-soft)', stroke: 'var(--danger)' },
  ];

  return (
    <svg
      viewBox="0 0 784 235"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 784, margin: '0 auto' }}
      role="img"
      aria-label="Chain of known complexity class inclusions from AC^0 through NC^1, L, NL=coNL, P, NP, PH, PSPACE=NPSPACE, and EXPTIME"
    >
      <text x="392" y="28" fontSize="13" fontWeight="700" fill="var(--text)" textAnchor="middle">
        The Fundamental Chain of Complexity Class Inclusions
      </text>

      {classes.map((c, idx) => (
        <g key={c.label}>
          <rect x={c.x} y={c.y} width={c.w} height={c.h} rx="8" fill={c.fill} stroke={c.stroke} strokeWidth="1.8" />
          <text x={c.x + c.w / 2} y={c.y + 21} fontSize="10.5" fontWeight="700" fontFamily="var(--font-mono)" fill={c.stroke} textAnchor="middle">
            {c.label}
          </text>
          <text x={c.x + c.w / 2} y={c.y + 37} fontSize="8.5" fill="var(--text-muted)" textAnchor="middle">
            {c.sub}
          </text>
          {idx < classes.length - 1 && (
            <text x={c.x + c.w + 7} y={c.y + 28} fontSize="11" fontWeight="700" fill="var(--text-faint)" textAnchor="middle">
              ⊆
            </text>
          )}
        </g>
      ))}

      {/* Strict separations proven by Hierarchy Theorems */}
      <path d="M 60 106 C 60 66, 142 66, 142 106" fill="none" stroke="var(--danger)" strokeWidth="1.8" />
      <text x="101" y="64" fontSize="9.5" fontWeight="700" fill="var(--danger)" textAnchor="middle">
        STRICT (≠) Håstad
      </text>

      <path d="M 219 166 C 219 208, 641 208, 641 166" fill="none" stroke="var(--ok)" strokeWidth="1.8" />
      <text x="430" y="218" fontSize="10" fontWeight="700" fill="var(--ok)" textAnchor="middle">
        L ⊊ PSPACE  (STRICT by Space Hierarchy Theorem!)
      </text>

      <path d="M 383 106 C 383 56, 727 56, 727 106" fill="none" stroke="var(--accent)" strokeWidth="1.8" />
      <text x="555" y="54" fontSize="10" fontWeight="700" fill="var(--accent)" textAnchor="middle">
        P ⊊ EXPTIME  (STRICT by Time Hierarchy Theorem!)
      </text>

      <text x="392" y="185" fontSize="9.5" fill="var(--text-muted)" textAnchor="middle">
        Open:  Is P = NP?   Is NP = coNP?   Is L = NL?   Is P = PSPACE?   (All shown with ⊆ — proven strictness spans across jumps!)
      </text>
    </svg>
  );
}

function PolynomialHierarchySvg() {
  const levels = [
    { k: 'k = 0', s: 'Sigma_0^p = P', p: 'Pi_0^p = P', y: 184 },
    { k: 'k = 1', s: 'Sigma_1^p = NP (exists y)', p: 'Pi_1^p = coNP (forall y)', y: 128 },
    { k: 'k = 2', s: 'Sigma_2^p (exists y forall z)', p: 'Pi_2^p (forall y exists z)', y: 72 },
    { k: 'k = 3', s: 'Sigma_3^p (exists forall exists)', p: 'Pi_3^p (forall exists forall)', y: 16 },
  ];
  return (
    <svg
      viewBox="0 0 760 238"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 760, margin: '0 auto' }}
      role="img"
      aria-label="Tower of the Polynomial Hierarchy showing alternating quantifiers Sigma_k^p and Pi_k^p climbing inside PSPACE"
    >
      {/* Arrows between levels */}
      <line x1="255" y1="184" x2="255" y2="168" stroke="var(--border-strong)" strokeWidth="1.5" />
      <line x1="505" y1="184" x2="505" y2="168" stroke="var(--border-strong)" strokeWidth="1.5" />
      <line x1="255" y1="128" x2="505" y2="112" stroke="var(--border-strong)" strokeWidth="1.2" strokeDasharray="3 3" />
      <line x1="505" y1="128" x2="255" y2="112" stroke="var(--border-strong)" strokeWidth="1.2" strokeDasharray="3 3" />
      <line x1="255" y1="72" x2="505" y2="56" stroke="var(--border-strong)" strokeWidth="1.2" strokeDasharray="3 3" />
      <line x1="505" y1="72" x2="255" y2="56" stroke="var(--border-strong)" strokeWidth="1.2" strokeDasharray="3 3" />

      {levels.map((lv) => (
        <g key={lv.k}>
          <text x="54" y={lv.y + 25} fontSize="11.5" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text-muted)">
            {lv.k}
          </text>
          <rect x="118" y={lv.y} width="268" height="40" rx="8" fill={lv.k === 'k = 0' ? 'var(--ok-soft)' : 'var(--accent-soft)'} stroke={lv.k === 'k = 0' ? 'var(--ok)' : 'var(--accent)'} strokeWidth="1.6" />
          <text x="252" y={lv.y + 24} fontSize="11.5" fontWeight="700" fontFamily="var(--font-mono)" fill={lv.k === 'k = 0' ? 'var(--ok)' : 'var(--accent)'} textAnchor="middle">
            {lv.s}
          </text>

          <rect x="404" y={lv.y} width="268" height="40" rx="8" fill={lv.k === 'k = 0' ? 'var(--ok-soft)' : 'var(--purple-soft)'} stroke={lv.k === 'k = 0' ? 'var(--ok)' : 'var(--purple)'} strokeWidth="1.6" />
          <text x="538" y={lv.y + 24} fontSize="11.5" fontWeight="700" fontFamily="var(--font-mono)" fill={lv.k === 'k = 0' ? 'var(--ok)' : 'var(--purple)'} textAnchor="middle">
            {lv.p}
          </text>
        </g>
      ))}
      <text x="716" y="120" fontSize="10" fontWeight="700" fill="var(--warn)" textAnchor="middle">
        ⊆ PSPACE
      </text>
      <text x="716" y="135" fontSize="9" fill="var(--text-muted)" textAnchor="middle">
        (TQBF has
      </text>
      <text x="716" y="147" fontSize="9" fill="var(--text-muted)" textAnchor="middle">
        poly(n) alts)
      </text>
    </svg>
  );
}

export const hierarchiesSpaceAndPhTopic: Topic = {
  id: 'hierarchies-space-and-ph',
  number: '7.1',
  title: 'Time & Space Hierarchies, Savitch, NL=coNL & Polynomial Hierarchy',
  summary:
    'Move from computability to resource bounds: define deterministic TIME/SPACE classes, P/NP/co-NP and Cook–Levin, prove strict separations with the Time and Space Hierarchy Theorems, master Savitch (PSPACE=NPSPACE) and Immerman–Szelepcsényi (NL=coNL), and climb the Polynomial Hierarchy.',
  status: 'ready',
  sections: [
    {
      id: 'time-space-p-np',
      number: '7.1',
      title: 'TIME/SPACE Classes, P, NP, co-NP & Cook–Levin',
      depth: 'concept',
      summary:
        'Decidable problems split sharply by asymptotic time and space budgets. Cook–Levin anchors NP-completeness by encoding any polynomial-time NTM computation tableau into a 3-SAT formula.',
      terms: ['TIME(t(n))', 'SPACE(s(n))', 'P', 'NP', 'co-NP', 'Cook–Levin Theorem', 'Karp Reduction'],
      slides: [
        {
          id: 'ch7-s1-primer',
          title: 'From "Can It Halt?" to "How Much Time & Space Does It Need?"',
          subtitle: 'Every resource-bounded complexity class fixes a machine model and an asymptotic budget',
          fragments: 2,
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, minmax(0, 1fr))', gap: '0.7rem' }}>
                <div className="panel-box" style={{ minWidth: 0, borderColor: 'var(--accent-border)' }}>
                  <div className="panel-box-title" style={{ textTransform: 'none', color: 'var(--accent)' }}>
                    P = ⋃ TIME(n^k)
                  </div>
                  <div style={{ fontSize: '0.81rem', color: 'var(--text-secondary)', lineHeight: 1.5 }}>
                    Decidable by a deterministic multi-tape TM in polynomial time <MathFormula tex="O(n^k)" />. Models <em>efficiently solvable</em> problems (sorting, shortest paths, linear programming, <code>PRIMES</code>).
                  </div>
                </div>
                <div className="panel-box" style={{ minWidth: 0, borderColor: 'var(--purple-border)' }}>
                  <div className="panel-box-title" style={{ textTransform: 'none', color: 'var(--purple)' }}>
                    NP (Poly-Time Verifiable)
                  </div>
                  <div style={{ fontSize: '0.81rem', color: 'var(--text-secondary)', lineHeight: 1.5 }}>
                    <MathFormula tex="x \in L \iff \exists y \in \{0,1\}^{p(|x|)}\; V(x,y)=1" /> for a poly-time deterministic verifier <MathFormula tex="V" />. Equivalent to poly-time nondeterministic TM!
                  </div>
                </div>
                <div className="panel-box" style={{ minWidth: 0, borderColor: 'var(--teal-border)' }}>
                  <div className="panel-box-title" style={{ textTransform: 'none', color: 'var(--teal)' }}>
                    co-NP (NO Has Short Proof)
                  </div>
                  <div style={{ fontSize: '0.81rem', color: 'var(--text-secondary)', lineHeight: 1.5 }}>
                    Complements of NP problems: <MathFormula tex="x \in L \iff \forall y\; V(x,y)=1" />. Flagship problem: <code>TAUTOLOGY</code> (is every assignment satisfying?).
                  </div>
                </div>
              </div>

              <Fragment index={1}>
                <div className="panel-box" style={{ fontSize: '0.83rem' }}>
                  <div className="panel-box-title" style={{ textTransform: 'none' }}>
                    Cook–Levin Theorem (1971): Why SAT Is Universal for All of NP
                  </div>
                  <div style={{ color: 'var(--text-secondary)', lineHeight: 1.55 }}>
                    For any <MathFormula tex="A \in \text{NP}" /> decided by NTM <MathFormula tex="N" /> in time <MathFormula tex="n^k" />, lay out an <MathFormula tex="n^k \times n^k" /> <strong>computation tableau</strong> (row <MathFormula tex="t" /> = tape configuration at step <MathFormula tex="t" />). Because each cell only depends on the <strong><MathFormula tex="2 \times 3" /> window</strong> above it, a poly-size Boolean formula checks: (1) valid start row, (2) legal <MathFormula tex="2 \times 3" /> transitions, (3) one symbol per cell, and (4) <MathFormula tex="q_{\text{accept}}" /> appears!
                  </div>
                </div>
              </Fragment>

              <Fragment index={2}>
                <Callout kind="invariant" title="SPACE(s(n)) Counts Only Work Tape!">
                  To define sub-linear space classes like <code>L = SPACE(log n)</code>, a TM gets a <strong>read-only input tape</strong> (not charged!) plus a separate <strong>read/write work tape</strong> holding at most <MathFormula tex="O(\log n)" /> bits — just enough for a constant number of indices/pointers into the input!
                </Callout>
              </Fragment>
            </div>
          ),
          notes: (
            <div className="study-notes">
              <p>
                Notice how Cook–Levin reuses the exact same <strong>local window trick</strong> you saw in Chapter 5&apos;s PCP proof! A Turing Machine transition only edits cells around its head, so validity of an entire <MathFormula tex="n^k" />-step accepting history reduces to <MathFormula tex="O(n^{2k})" /> tiny local constraints.
              </p>
              <p>
                And keep the symmetry crisp: if <MathFormula tex="\text{P} = \text{NP}" />, then since <MathFormula tex="\text{P}" /> is closed under complement, <MathFormula tex="\text{NP} = \text{co-NP}" /> too. Conversely, proving <MathFormula tex="\text{NP} \ne \text{co-NP}" /> would immediately prove <MathFormula tex="\text{P} \ne \text{NP}" />!
              </p>
            </div>
          ),
        },
        {
          id: 'ch7-s1-chain',
          title: 'The Grand Inclusion Map: What Is Known vs. Open',
          subtitle: 'Every adjacent step is proven ⊆ — yet strict separations leap across major gaps',
          visual: <ComplexityInclusionSvg />,
          notes: (
            <div className="study-notes">
              <p>
                Study this horizontal spine carefully — Chapters 7 and 8 live entirely on this map! Notice how <strong>space is reusable</strong> while <strong>time is not</strong>: that is why a <MathFormula tex="\log n" />-space machine has at most <MathFormula tex="2^{O(\log n)} = \text{poly}(n)" /> configurations and therefore runs in polynomial time (<MathFormula tex="\text{L} \subseteq \text{NL} \subseteq \text{P}" />). Likewise, a <MathFormula tex="\text{poly}(n)" />-space machine has at most <MathFormula tex="2^{\text{poly}(n)}" /> configurations, so <MathFormula tex="\text{PSPACE} \subseteq \text{EXPTIME}" />.
              </p>
            </div>
          ),
        },
      ],
    },
    {
      id: 'hierarchy-theorems',
      number: '7.2',
      title: 'Deterministic Time & Space Hierarchy Theorems',
      depth: 'mechanism',
      summary:
        'More time or space strictly buys more computational power — proven by running a resource-bounded diagonalizer D against every faster machine M.',
      terms: ['Time Hierarchy Theorem', 'Space Hierarchy Theorem', 'Time-Constructible', 'P != EXPTIME', 'L != PSPACE'],
      slides: [
        {
          id: 'ch7-s2-statements',
          title: 'More Budget = Strictly More Languages (With Small Overhead)',
          subtitle: 'Diagonalizing inside a capped budget T(n) avoids the Halting Problem entirely!',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, minmax(0, 1fr))', gap: '0.75rem' }}>
                <div className="panel-box" style={{ minWidth: 0, borderColor: 'var(--accent-border)' }}>
                  <div className="panel-box-title" style={{ textTransform: 'none', color: 'var(--accent)' }}>
                    Time Hierarchy (Hartmanis–Stearns)
                  </div>
                  <MathFormula tex="f(n) = o\!\left(\frac{g(n)}{\log g(n)}\right) \implies \mathsf{TIME}(f(n)) \subsetneq \mathsf{TIME}(g(n))" display />
                  <div style={{ fontSize: '0.79rem', color: 'var(--text-secondary)' }}>
                    The <MathFormula tex="\log g(n)" /> factor comes from the overhead of simulating an arbitrary multi-tape TM <MathFormula tex="M" /> on a fixed universal 2-tape TM (Hennie–Stearns).
                  </div>
                </div>
                <div className="panel-box" style={{ minWidth: 0, borderColor: 'var(--ok-border)' }}>
                  <div className="panel-box-title" style={{ textTransform: 'none', color: 'var(--ok)' }}>
                    Space Hierarchy (Hartmanis–Lewis–Stearns)
                  </div>
                  <MathFormula tex="f(n) = o(g(n)) \implies \mathsf{SPACE}(f(n)) \subsetneq \mathsf{SPACE}(g(n))" display />
                  <div style={{ fontSize: '0.79rem', color: 'var(--text-secondary)' }}>
                    Even cleaner! Simulating <MathFormula tex="M" />&apos;s work tape costs only a <strong>constant</strong> multiplicative space factor (for <MathFormula tex="g(n) \ge \log n" />).
                  </div>
                </div>
              </div>
              <Callout kind="invariant" title="Requirement: Time- / Space-Constructible Functions">
                The outer budget <MathFormula tex="g(n)" /> must be <strong>constructible</strong> — i.e., a TM can compute <MathFormula tex="g(n)" /> on input <MathFormula tex="1^n" /> in time <MathFormula tex="O(g(n))" /> (or space <MathFormula tex="O(g(n))" />) so the diagonalizer knows when to cut off the simulation timer! Standard functions (<MathFormula tex="n^k, 2^n, \log n" />) are all constructible.
              </Callout>
            </div>
          ),
          notes: (
            <div className="study-notes">
              <p>
                Notice the instant corollaries: take <MathFormula tex="f(n) = n^{\log n}" /> and <MathFormula tex="g(n) = 2^n" /> to get <strong><MathFormula tex="\text{P} \subsetneq \text{EXPTIME}" /></strong>! Take <MathFormula tex="f(n) = \log n" /> and <MathFormula tex="g(n) = n" /> to get <strong><MathFormula tex="\text{L} \subsetneq \text{PSPACE}" /></strong>!
              </p>
              <p>
                Why doesn&apos;t the diagonalizer <MathFormula tex="D" /> run into an unsolvable contradiction like Chapter 5? Because on input <MathFormula tex="\langle M \rangle 10^k" /> (padded to length <MathFormula tex="n" />!), <MathFormula tex="D" /> only simulates <MathFormula tex="M" /> for <MathFormula tex="g(n)" /> steps and flips the answer. When <MathFormula tex="M" /> is strictly faster (<MathFormula tex="f(n) \log f(n) \ll g(n)" />), the simulation finishes in time for large enough padding <MathFormula tex="k" /> — proving <MathFormula tex="D \notin \text{TIME}(f(n))" /> while <MathFormula tex="D \in \text{TIME}(g(n))" />!
              </p>
            </div>
          ),
        },
        {
          id: 'ch7-s2-check',
          title: 'Quick Check: Padding in the Time Hierarchy Proof',
          visual: (
            <CheckQuestion
              prompt="In the Time Hierarchy Theorem proof, why do we feed the diagonalizer D inputs padded like <M>10^k instead of just <M>?"
              options={[
                { id: 'a', label: 'Because Turing Machines can only accept binary strings containing at least one zero.' },
                { id: 'b', label: 'To ensure there is an input length n large enough that the O(g(n)) budget covers the constant simulation overhead of M running in f(n) time.' },
                { id: 'c', label: 'To make the language L(D) context-free.' },
                { id: 'd', label: 'To avoid needing time-constructibility.' },
              ]}
              correctId="b"
              explanation="Machine M has some hidden constant simulation factor c_M depending on M's alphabet/states. Padding <M> to arbitrarily long strings <M>10^k lets us pick n large enough that c_M * f(n) * log f(n) < g(n), guaranteeing D finishes simulating M within its budget and disagrees with M on that padded input!"
            />
          ),
          notes: (
            <div className="study-notes">
              <p>
                What a subtle detail — and notice how padding lets you handle asymptotic <MathFormula tex="O(\cdot)" /> constants cleanly.
              </p>
            </div>
          ),
        },
      ],
    },
    {
      id: 'savitch-and-nl-conl',
      number: '7.3',
      title: 'Savitch’s Theorem (PSPACE=NPSPACE) & Immerman–Szelepcsényi (NL=coNL)',
      depth: 'internals',
      summary:
        'Unlike time (where P vs NP is wide open), nondeterminism barely helps space: Savitch gives a quadratic deterministic simulation, and inductive counting proves NL is closed under complement!',
      terms: ['Savitch Theorem', 'PSPACE = NPSPACE', 'REACH / STCON', 'NL = coNL', 'Immerman–Szelepcsényi', 'Inductive Counting'],
      slides: [
        {
          id: 'ch7-s3-savitch',
          title: 'Savitch’s Theorem (1970): Divide-and-Conquer Beats Nondeterminism',
          subtitle: 'Check whether configuration c_1 reaches c_2 in at most t steps by guessing a midpoint c_mid',
          visual: (
            <Derivation
              title="Recursive Procedure CANYIELD(c_1, c_2, t)"
              revealAllByDefault={false}
              steps={[
                {
                  label: 'Configuration graph size',
                  tex: '|V_G| = 2^{O(s(n))} \\implies \\text{any shortest accepting path has length } \\le 2^{c \\cdot s(n)}',
                  note: 'An NTM using space s(n) >= log n has only 2^{O(s(n))} distinct configurations (state + head positions + work tape).',
                },
                {
                  label: 'Base cases (t = 0 or t = 1)',
                  tex: '\\text{t=0: } (c_1 = c_2), \\qquad \\text{t=1: } (c_1 = c_2 \\lor c_1 \\vdash_N c_2)',
                  note: 'Directly checkable in O(s(n)) deterministic space by inspecting transition rules.',
                },
                {
                  label: 'Recursive step (halve path length!)',
                  tex: '\\exists c_{\\text{mid}}:\\; \\mathsf{CANYIELD}(c_1, c_{\\text{mid}}, t/2) \\;\\land\\; \\mathsf{CANYIELD}(c_{\\text{mid}}, c_2, t/2)',
                  note: 'Loop over all possible midpoint configurations c_mid. CRITICAL: the second recursive call REUSES the stack frame memory freed by the first call!',
                },
                {
                  label: 'Total deterministic space bound',
                  tex: '\\text{Depth } = \\log_2(2^{O(s(n))}) = O(s(n)), \\; \\text{frame size } = O(s(n)) \\implies \\mathsf{NSPACE}(s(n)) \\subseteq \\mathsf{SPACE}(s(n)^2)',
                  note: 'Since the square of a polynomial is still a polynomial, PSPACE = NPSPACE! (And L <= NL <= SPACE(log^2 n).)',
                },
              ]}
            />
          ),
          notes: (
            <div className="study-notes">
              <p>
                Pause and compare time vs. space! For time, simulating a nondeterministic machine seems to take exponential time <MathFormula tex="2^{\text{poly}(n)}" />. For space, Savitch&apos;s theorem eliminates nondeterminism with only a <strong>quadratic blowup</strong> — proving <MathFormula tex="\text{PSPACE} = \text{NPSPACE}" />!
              </p>
              <p>
                Why doesn&apos;t the exact same trick collapse <MathFormula tex="\text{P} = \text{NP}" />? Because looping over all <MathFormula tex="2^{O(s)}" /> midpoints at every level explodes <em>time</em> to <MathFormula tex="2^{O(s^2)}" />!
              </p>
            </div>
          ),
        },
        {
          id: 'ch7-s3-imm-szel',
          title: 'Immerman–Szelepcsényi (1987): Worked Inductive Counting (NL = coNL)',
          subtitle: 'How can a log-space NTM certify that vertex t is UNREACHABLE from s?',
          visual: (
            <StateTrace
              title="Inductive Counting on 4-Vertex Graph: s=0 -> 1 -> 2, vertex 3 isolated"
              columns={['Inductive Step', 'Log-Space State', 'Why It Is Sound']}
              steps={[
                {
                  label: 'Base k = 0',
                  summary: 'At distance 0 from s, only vertex 0 is reachable: exact count c_0 = 1.',
                  status: 'ok',
                  state: {
                    k: '0',
                    c_k: '1 (exact count of R_0 = {0})',
                    t_seen: 'no (t = 3)',
                  },
                },
                {
                  label: 'Compute c_1 from c_0',
                  summary: 'For each v in {0,1,2,3}, guess a path from 0 to all c_0=1 vertices in R_0; if we miss any, ABORT (reject branch). Check if v is in R_0 or has an edge from R_0.',
                  status: 'normal',
                  state: {
                    k: '1',
                    c_k: '2 (R_1 = {0, 1} verified!)',
                    t_seen: 'no (t = 3)',
                  },
                },
                {
                  label: 'Compute c_2 from c_1',
                  summary: 'Use verified exact count c_1 = 2 to ensure we witness BOTH vertices in R_1 before checking neighbors. Count rises to c_2 = 3 (R_2 = {0,1,2}).',
                  status: 'normal',
                  state: {
                    k: '2',
                    c_k: '3 (R_2 = {0, 1, 2} verified!)',
                    t_seen: 'no (t = 3)',
                  },
                },
                {
                  label: 'Certify NON-REACH',
                  summary: 'Knowing exact c_3 = 3, loop over all 3 reachable vertices in R_3: NONE equals t=3! Accept NON-REACH in O(log n) space!',
                  status: 'ok',
                  state: {
                    k: '3 (= n-1)',
                    c_k: '3 (all 3 found, none is t=3)',
                    t_seen: 'CERTIFIED UNREACHABLE!',
                  },
                },
              ]}
            />
          ),
          notes: (
            <div className="study-notes">
              <p>
                Everyone thought <MathFormula tex="\text{NL} \ne \text{co-NL}" /> for decades — after all, in <MathFormula tex="\text{O}(\log n)" /> space you can&apos;t even store the visited set! Then Neil Immerman and Róbert Szelepcsényi independently stunned the field with <strong>inductive counting</strong> (earning the 1995 Gödel Prize):
              </p>
              <p>
                Suppose you want to verify a <em>negative</em> claim (&ldquo;NO path from <MathFormula tex="s" /> to <MathFormula tex="t" />&rdquo;). If a nondeterministic machine merely loops over vertices and guesses paths, it might <em>conveniently forget</em> the one vertex leading to <MathFormula tex="t" />. Knowing the <strong>exact count <MathFormula tex="c_k" /></strong> of vertices reachable in <MathFormula tex="\le k" /> steps solves that completely: if the prover misses even a single vertex of <MathFormula tex="R_k" />, the counter stops below <MathFormula tex="c_k" /> and the branch immediately rejects!
              </p>
            </div>
          ),
        },
      ],
    },
    {
      id: 'polynomial-hierarchy',
      number: '7.4',
      title: 'The Polynomial Hierarchy (PH)',
      depth: 'mechanism',
      summary:
        'Generalizing NP (∃) and co-NP (∀) to k alternating polynomial-bounded quantifiers defines PH — a delicate tower where collapsing any single level collapses the entire tower above it.',
      terms: ['Polynomial Hierarchy', 'Sigma_k^p', 'Pi_k^p', 'TQBF', 'Hierarchy Collapse'],
      slides: [
        {
          id: 'ch7-s4-tower',
          title: 'Climbing Alternating Quantifiers: From NP & co-NP to PH',
          subtitle: 'Equivalent characterization via oracles: Sigma_{k+1}^p = NP^(Sigma_k^p)',
          visual: <PolynomialHierarchySvg />,
          notes: (
            <div className="study-notes">
              <p>
                Think of <MathFormula tex="\text{PH}" /> as a two-player bounded game of alternating <em>there exists</em> (<MathFormula tex="\exists" />) and <em>for all</em> (<MathFormula tex="\forall" />) moves:
              </p>
              <ul>
                <li><strong><MathFormula tex="\Sigma_2^p" /></strong>: &ldquo;Does there exist a small circuit <MathFormula tex="C" /> such that for all inputs <MathFormula tex="x" />, <MathFormula tex="C(x) = f(x)" />?&rdquo; (Circuit Minimization / <code>MIN-DNF</code>!)</li>
                <li><strong><MathFormula tex="\Pi_2^p" /></strong>: &ldquo;For every attack <MathFormula tex="a" />, does there exist a defense <MathFormula tex="d" /> that survives?&rdquo;</li>
                <li><strong>Collapse Theorem:</strong> If <MathFormula tex="\Sigma_k^p = \Pi_k^p" /> for <em>any</em> <MathFormula tex="k" />, then the entire hierarchy collapses to level <MathFormula tex="k" /> (<MathFormula tex="\text{PH} = \Sigma_k^p" />)! Most theorists believe <MathFormula tex="\text{PH}" /> is infinite (never collapses).</li>
              </ul>
            </div>
          ),
        },
        {
          id: 'ch7-s4-check',
          title: 'Quick Check: Polynomial Hierarchy Collapse',
          visual: (
            <CheckQuestion
              prompt="If someone proved that a co-NP-complete problem (like TAUTOLOGY) can be solved in NP, what would immediately follow about the Polynomial Hierarchy (PH)?"
              options={[
                { id: 'a', label: 'PH would prove P = EXPTIME.' },
                { id: 'b', label: 'Nothing — higher levels Sigma_2^p and Sigma_3^p would remain completely unaffected.' },
                { id: 'c', label: 'NP = co-NP would hold, collapsing the entire PH down to the first level (PH = NP)!' },
                { id: 'd', label: 'PSPACE would collapse into L.' },
              ]}
              correctId="c"
              explanation="If a co-NP-complete problem is in NP, then co-NP ⊆ NP (and by complement symmetry, NP = co-NP, i.e., Sigma_1^p = Pi_1^p). By induction using the oracle definition Sigma_{k+1}^p = NP^{Sigma_k^p}, every higher level collapses right down into NP!"
            />
          ),
          notes: (
            <div className="study-notes">
              <p>
                Keep that collapse intuition handy — we are about to use it in the <strong>Karp–Lipton Theorem</strong> in the very next topic!
              </p>
            </div>
          ),
        },
      ],
    },
  ],
};
