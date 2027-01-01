import type { Topic } from '@/types/content';
import { Callout } from '@/components/Callout';
import { CheckQuestion, Fragment, MathFormula, MetricChart } from '@/primitives';

function PhaseTransitionSvg() {
  return (
    <svg
      viewBox="0 0 820 242"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 820, margin: '0 auto' }}
      role="img"
      aria-label="Random 3-SAT phase transition at clause-to-variable ratio alpha = 4.26 showing satisfiability probability dropping from 1 to 0 and solver cost peaking sharply at the critical cliff"
    >
      {/* Axes */}
      <rect x="64" y="18" width="716" height="176" rx="8" fill="var(--bg-elevated)" stroke="var(--border-strong)" strokeWidth="1.4" />

      {/* Critical zone band */}
      <rect x="372" y="18" width="76" height="176" fill="var(--warn-soft)" opacity="0.65" />
      <line x1="410" y1="18" x2="410" y2="194" stroke="var(--warn)" strokeWidth="2" strokeDasharray="5 4" />
      <text x="410" y="34" textAnchor="middle" fontSize="10" fontWeight="700" fill="var(--warn)">
        α_c ≈ 4.267 (Cliff)
      </text>

      {/* Regions */}
      <text x="210" y="42" textAnchor="middle" fontSize="10.2" fontWeight="700" fill="var(--ok)">
        Under-Constrained (Easy SAT)
      </text>
      <text x="210" y="57" textAnchor="middle" fontSize="8.8" fill="var(--text-muted)">
        Many models; random walks &amp; CDCL finish fast
      </text>

      <text x="616" y="42" textAnchor="middle" fontSize="10.2" fontWeight="700" fill="var(--accent)">
        Over-Constrained (Easy UNSAT)
      </text>
      <text x="616" y="57" textAnchor="middle" fontSize="8.8" fill="var(--text-muted)">
        Short proofs; conflicts fire near top of tree
      </text>

      {/* P(SAT) curve: drops from ~1 to ~0 around x=410 */}
      <path
        d="M 80 68 C 220 68, 355 70, 392 100 C 414 126, 424 168, 468 182 L 760 184"
        fill="none"
        stroke="var(--ok)"
        strokeWidth="2.8"
      />
      <text x="118" y="84" fontSize="9.5" fontWeight="700" fill="var(--ok)">
        P(SAT) ≈ 1.0
      </text>
      <text x="530" y="175" fontSize="9.5" fontWeight="700" fill="var(--ok)">
        P(SAT) → 0.0
      </text>

      {/* Hardness / Search cost spike */}
      <path
        d="M 80 184 C 240 184, 348 176, 384 122 C 398 92, 405 56, 410 52 C 415 56, 424 98, 444 136 C 482 174, 580 182, 760 184"
        fill="none"
        stroke="var(--danger)"
        strokeWidth="2.8"
      />
      <text x="488" y="92" fontSize="9.6" fontWeight="700" fill="var(--danger)">
        Median Solver Cost Peak
      </text>
      <text x="488" y="106" fontSize="8.5" fill="var(--text-muted)">
        (Frozen backbone variables + long proofs)
      </text>

      {/* X-axis ticks */}
      <text x="80" y="212" textAnchor="middle" fontSize="9.5" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        α = 2.0
      </text>
      <text x="245" y="212" textAnchor="middle" fontSize="9.5" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        3.5
      </text>
      <text x="410" y="212" textAnchor="middle" fontSize="10" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--warn)">
        4.267
      </text>
      <text x="585" y="212" textAnchor="middle" fontSize="9.5" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        5.5
      </text>
      <text x="750" y="212" textAnchor="middle" fontSize="9.5" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        7.0
      </text>
      <text x="410" y="232" textAnchor="middle" fontSize="10" fontWeight="700" fill="var(--text)">
        Clause-to-Variable Ratio α = m / n (Random 3-SAT)
      </text>

      {/* Y-axis label */}
      <text x="32" y="110" textAnchor="middle" fontSize="9.5" fontWeight="700" fill="var(--text-muted)" transform="rotate(-90 32 110)">
        P(SAT) &amp; Runtime
      </text>
    </svg>
  );
}

function ModernSolverPipelineSvg() {
  return (
    <svg
      viewBox="0 0 820 206"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 820, margin: '0 auto' }}
      role="img"
      aria-label="Modern Kissat and CaDiCaL SAT solver architecture integrating CDCL search, LBD clause database management, and periodic inprocessing"
    >
      <defs>
        <marker id="msArr" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="5" markerHeight="5" orient="auto">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--accent)" />
        </marker>
      </defs>

      <rect x="14" y="14" width="792" height="178" rx="10" fill="var(--bg-elevated)" stroke="var(--border-strong)" strokeWidth="1.4" />
      <text x="32" y="36" fontSize="11.2" fontWeight="700" fill="var(--text)">
        Modern CDCL Loop (Kissat / CaDiCaL Architecture)
      </text>

      {[
        { x: 30, title: '1. Preprocess / Simplifier', sub: 'BVE · Subsumption · Probing', tone: 'purple' },
        { x: 222, title: '2. VSIDS + Phase Saving', sub: 'Pick highest-activity var', tone: 'accent' },
        { x: 414, title: '3. 2WL BCP Hot Loop', sub: 'Blocking-lit unit propagation', tone: 'ok' },
        { x: 606, title: '4. 1-UIP + LBD + Restart', sub: 'Learn glue, Glucose/Luby', tone: 'warn' },
      ].map((b, idx) => (
        <g key={b.title}>
          <rect
            x={b.x}
            y="54"
            width="174"
            height="60"
            rx="8"
            fill={`var(--${b.tone}-soft)`}
            stroke={`var(--${b.tone})`}
            strokeWidth="1.6"
          />
          <text x={b.x + 87} y="77" textAnchor="middle" fontSize="9.8" fontWeight="700" fill={`var(--${b.tone})`}>
            {b.title}
          </text>
          <text x={b.x + 87} y="96" textAnchor="middle" fontSize="8.6" fill="var(--text-secondary)">
            {b.sub}
          </text>
          {idx < 3 && (
            <line
              x1={b.x + 174}
              y1="84"
              x2={b.x + 190}
              y2="84"
              stroke="var(--accent)"
              strokeWidth="1.8"
              markerEnd="url(#msArr)"
            />
          )}
        </g>
      ))}

      {/* Inprocessing strip */}
      <rect x="30" y="132" width="750" height="44" rx="8" fill="var(--bg-subtle)" stroke="var(--accent-border)" strokeWidth="1.5" />
      <text x="405" y="151" textAnchor="middle" fontSize="10" fontWeight="700" fill="var(--accent)">
        Periodic Inprocessing (Every N Conflicts at DL 0) + DRAT/LRAT Proof Logging
      </text>
      <text x="405" y="167" textAnchor="middle" fontSize="8.7" fill="var(--text-muted)">
        Vivification (re-propagate clauses to shrink them) · Bounded Variable Elimination (BVE) · Failed Literal Probing · Delete high-LBD clauses
      </text>
    </svg>
  );
}

export const vsidsPhaseTransitionModernSolversTopic: Topic = {
  id: 'vsids-phase-transition-modern-solvers',
  number: '5.3',
  title: 'VSIDS, Restarts, 4.26 Phase Transition & Modern Solvers',
  summary:
    'Master dynamic conflict-focused branching (VSIDS), Glucose LBD vs. Luby restarts, random 3-SAT phase-transition physics around α = 4.26, and production Kissat/CaDiCaL/MaxSAT tuning.',
  status: 'ready',
  sections: [
    {
      id: 'vsids-phase-saving-restarts',
      number: '5.3.1',
      title: 'VSIDS, Phase Saving & Luby / Glucose LBD Restarts',
      depth: 'internals',
      summary:
        'Steer CDCL toward active conflict cores with VSIDS, preserve partial subproblem solutions via phase saving, and escape heavy-tailed search traps with Luby and Glucose LBD restarts.',
      prerequisites: ['Section 5.2.1 (CDCL & learned clauses)'],
      terms: ['VSIDS', 'phase saving', 'Luby sequence', 'LBD', 'Literal Block Distance', 'glue clause', 'heavy-tailed distribution'],
      slides: [
        {
          id: 'vsids-intuition',
          title: 'VSIDS & Phase Saving: Focusing Search on the Conflict Core',
          subtitle: 'Why counting total clause occurrences fails, and why exponential activity decay wins.',
          tag: 'Branching Heuristic',
          fragments: 2,
          takeaway:
            'VSIDS bumps variables involved in recent conflicts and decays all scores every conflict, locking CDCL onto the hardest active subproblem; Phase Saving remembers each variable’s last value across restarts.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.65rem' }}>
              <div className="lab-grid-2">
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box" style={{ minWidth: 0, borderTop: '3px solid var(--accent)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--accent)' }}>
                      VSIDS (Variable State Independent Decaying Sum)
                    </div>
                    <ul style={{ margin: 0, paddingLeft: '1.15rem', fontSize: '0.81rem', color: 'var(--text-secondary)' }}>
                      <li>
                        <strong>Every conflict:</strong> Add <MathFormula tex="+\Delta" /> to the activity score of every
                        variable appearing in the conflict resolution path (or learned clause).
                      </li>
                      <li>
                        <strong>Exponential decay:</strong> Instead of dividing 100,000 scores by{' '}
                        <MathFormula tex="0.95" /> each step, multiply the bump increment by{' '}
                        <MathFormula tex="\Delta \leftarrow \Delta / 0.95" /> (EVSIDS)!
                      </li>
                      <li>
                        <strong>O(log n) selection:</strong> Maintain a binary max-heap of unassigned variables by
                        activity score.
                      </li>
                    </ul>
                  </div>
                </Fragment>

                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box" style={{ minWidth: 0, borderTop: '3px solid var(--purple)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--purple)' }}>
                      Phase Saving (Polarity Caching)
                    </div>
                    <ul style={{ margin: 0, paddingLeft: '1.15rem', fontSize: '0.81rem', color: 'var(--text-secondary)' }}>
                      <li>
                        VSIDS picks <em>which</em> variable <MathFormula tex="x" /> to branch on;{' '}
                        <strong>Phase Saving</strong> picks <em>True vs. False</em>!
                      </li>
                      <li>
                        Every time <MathFormula tex="x" /> is assigned (by decision or BCP), save{' '}
                        <code>saved_phase[x] = val</code>.
                      </li>
                      <li>
                        When a restart unwinds to DL 0, branching on <MathFormula tex="x" /> reuses{' '}
                        <code>saved_phase[x]</code> — preserving solved subcomponents without re-exploring them!
                      </li>
                    </ul>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                Notice why Chaff’s creators called it <strong>Variable State Independent</strong>: VSIDS does not recount
                how many unsatisfied clauses contain <MathFormula tex="x" /> whenever variables change. It only updates
                scores on <em>conflicts</em>. That creates a powerful positive feedback loop: the solver zooms straight
                into whichever localized cluster of clauses is generating conflicts, ignoring the other 99% of the
                formula until that cluster is solved or proved UNSAT.
              </p>
              <p>
                Without <strong>Phase Saving</strong> (Pipatsrisawat &amp; Darwiche, 2007), frequent restarts would throw
                away compatible truth assignments already found for easy independent components. Combining Phase Saving
                with restarts (and modern <em>target phasing</em> / <em>rephasing</em> in Kissat) gives the best of
                both worlds.
              </p>
            </>
          ),
        },
        {
          id: 'luby-vs-glucose-restarts',
          title: 'Luby Restarts vs. Glucose LBD Adaptive Restarts',
          subtitle: 'Why throwing away the decision stack (while keeping learned clauses!) makes SAT exponentially faster.',
          tag: 'Restart Policies',
          fragments: 2,
          takeaway:
            'A restart keeps all learned clauses and VSIDS scores while resetting the decision stack to DL 0 — letting newly learned clauses immediately reorder the search.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.65rem' }}>
              <div className="lab-grid-2">
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box" style={{ minWidth: 0, borderTop: '3px solid var(--warn)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--warn)' }}>
                      Luby Universal Restart Sequence
                    </div>
                    <MathFormula tex="1, 1, 2, 1, 1, 2, 4, 1, 1, 2, 1, 1, 2, 4, 8, \dots \times u" display />
                    <p style={{ margin: '0.35rem 0 0', fontSize: '0.81rem', color: 'var(--text-secondary)' }}>
                      Gomes et al. (1998) discovered SAT runtimes follow <strong>heavy-tailed distributions</strong>: one
                      unlucky early branch takes hours while another takes milliseconds. Luby restarts provably minimize
                      expected runtime within a logarithmic factor of an omniscient fixed cutoff!
                    </p>
                  </div>
                </Fragment>

                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box" style={{ minWidth: 0, borderTop: '3px solid var(--ok)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--ok)' }}>
                      Glucose LBD (Literal Block Distance)
                    </div>
                    <p style={{ margin: 0, fontSize: '0.81rem', color: 'var(--text-secondary)' }}>
                      Audemard &amp; Simon (2009) define a clause’s <strong>LBD</strong> as the number of{' '}
                      <em>distinct decision levels</em> among its literals!
                    </p>
                    <ul style={{ margin: '0.35rem 0 0', paddingLeft: '1.15rem', fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                      <li>
                        <strong>Glue Clauses (LBD ≤ 2):</strong> Connect at most 2 decision blocks — kept forever!
                      </li>
                      <li>
                        <strong>Dynamic Glucose Restart:</strong> Trigger restart whenever short-term moving average of
                        LBD spikes above long-term LBD average (search drifted into high-LBD junk!).
                      </li>
                    </ul>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                A common misconception is that a SAT restart “starts over from scratch.” False! On restart, the solver
                only unwinds the <em>assignment trail</em> to Decision Level 0. All learned clauses, VSIDS activity
                scores, and saved phases remain intact. Thus the solver immediately puts its freshest, highest-activity
                variables at the top of the tree!
              </p>
              <p>
                Look at the LBD insight: a 10-literal clause whose literals come from only 2 decision levels (
                <code>LBD = 2</code>) acts like a tight “glue” bridge between two subproblems, whereas a 4-literal
                clause spanning 4 distinct decision levels (<code>LBD = 4</code>) rarely propagates until deep in search.
                Modern solvers (Kissat/CaDiCaL) alternate rapid Glucose-style reluctant-doubling restarts for UNSAT proofs
                with longer Luby/stable phases for SAT models!
              </p>
            </>
          ),
        },
        {
          id: 'lbd-worked-metric-slide',
          title: 'Worked LBD Calculation & Heuristic Speedup Impact',
          subtitle: 'Computing Literal Block Distance by hand and comparing component contributions.',
          tag: 'Worked Example',
          takeaway: 'LBD depends on distinct decision levels, not raw clause length — glue clauses (LBD ≤ 2) are permanently protected from clause-database deletion.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.65rem' }}>
              <div className="panel-box" style={{ fontSize: '0.81rem', color: 'var(--text-secondary)' }}>
                <div className="panel-box-title">Worked LBD Example</div>
                Suppose a learned clause is{' '}
                <code className="mono">(¬x₁@2 ∨ x₄@2 ∨ x₇@2 ∨ ¬x₉@5 ∨ x₁₂@5)</code>. Even though it has{' '}
                <strong>5 literals</strong>, they sit at only <strong>2 distinct decision levels</strong>{' '}
                <code className="mono">{'{2, 5}'}</code> — so <MathFormula tex="\text{LBD} = 2" /> (a{' '}
                <strong style={{ color: 'var(--ok)' }}>Glue Clause</strong>!). By contrast,{' '}
                <code className="mono">(x₁@1 ∨ x₂@3 ∨ x₃@5 ∨ x₄@7)</code> has length 4 yet{' '}
                <MathFormula tex="\text{LBD} = 4" />.
              </div>
              <MetricChart
                title="Typical Conflict-Reduction Impact on Structured Industrial Benchmarks (Illustrative Order of Magnitude)"
                defaultScale="log"
                items={[
                  { label: 'Plain DPLL (no learning)', sublabel: 'Chronological backtracking', value: 100000, displayValue: '~10⁵× slower', tone: 'danger' },
                  { label: 'CDCL + Static Ordering', sublabel: '1-UIP + fixed variable order', value: 420, displayValue: '~420×', tone: 'warn' },
                  { label: 'CDCL + VSIDS (no restarts)', sublabel: 'Dynamic conflict focus', value: 18, displayValue: '~18×', tone: 'purple' },
                  { label: 'CDCL + VSIDS + Phase Saving + LBD', sublabel: 'Modern Kissat/CaDiCaL core', value: 1, displayValue: '1× (baseline)', tone: 'ok' },
                ]}
                footnote="Each mechanism compounds: 2WL speeds up BCP per conflict, while VSIDS + LBD restarts slash total conflicts by orders of magnitude."
              />
            </div>
          ),
          notes: (
            <p>
              Without periodic <strong>clause-database reduction</strong> (deleting high-LBD learned clauses that haven’t
              participated in recent conflicts), a solver running millions of conflicts would bloat its watch lists and
              choke BCP cache locality. LBD tells the garbage collector cleanly what to keep (tier-1 glue{' '}
              <code>LBD ≤ 2</code>, tier-2 <code>LBD ≤ 6</code>) vs. what to evict.
            </p>
          ),
        },
        {
          id: 'check-lbd-vsids',
          title: 'Retrieval Check: LBD & Restarts',
          subtitle: 'Verify what LBD measures and what survives a CDCL restart.',
          tag: 'Retrieval Check',
          visual: (
            <CheckQuestion
              scenario="During a CDCL run, a solver learns C = (¬a@1 ∨ b@1 ∨ c@1 ∨ d@4 ∨ e@4) right before triggering a Glucose restart."
              prompt="What is C’s Literal Block Distance (LBD), and what happens to C and VSIDS scores when the restart executes?"
              options={[
                {
                  id: 'a',
                  label: 'LBD = 5; C is deleted on restart and VSIDS resets all variable activities to 0',
                  detail: 'Restart resets learned clauses and VSIDS scores',
                },
                {
                  id: 'b',
                  label: 'LBD = 2 (two distinct levels {1, 4}); C is kept as a glue clause and VSIDS + saved phases survive the restart',
                  detail: 'Restarts only unwind the assignment trail to DL 0',
                },
                {
                  id: 'c',
                  label: 'LBD = 3 (maximum gap 4 − 1); C is kept only until the next conflict',
                  detail: 'LBD measures the arithmetic span between max and min level',
                },
                {
                  id: 'd',
                  label: 'LBD = 1 because 1-UIP cuts always produce glue clauses of LBD 1',
                  detail: 'Every 1-UIP clause has LBD 1',
                },
              ]}
              correctId="b"
              explanation="LBD counts the number of distinct decision levels in the clause: {1, 4} gives LBD = 2 (a glue clause!). A restart only resets the assignment trail back to Decision Level 0; learned clauses, VSIDS activities, and saved phases all survive."
            />
          ),
          notes: (
            <p>
              Note that unit clauses learned at DL 0 have LBD 1 (and immediately force a permanent assignment), while
              multi-literal 1-UIP clauses typically have LBD ≥ 2.
            </p>
          ),
        },
      ],
    },
    {
      id: 'phase-transition-kissat-maxsat',
      number: '5.3.2',
      title: '4.26 3-SAT Phase Transition & Kissat/CaDiCaL/MaxSAT Tuning',
      depth: 'sota',
      summary:
        'Understand the α ≈ 4.267 random 3-SAT phase transition, modern inprocessing in Kissat/CaDiCaL, and MaxSAT core-guided optimization.',
      prerequisites: ['Section 5.3.1 (VSIDS & LBD restarts)'],
      terms: ['phase transition', '4.26', 'backbone', 'Kissat', 'CaDiCaL', 'inprocessing', 'vivification', 'BVE', 'DRAT', 'MaxSAT', 'RC2'],
      slides: [
        {
          id: 'phase-transition-physics',
          title: 'The 4.26 Random 3-SAT Phase-Transition Cliff',
          subtitle: 'Why almost all NP-hard random instances are trivial except in a razor-thin critical band.',
          tag: 'Statistical Physics',
          takeaway: 'At α = m/n ≈ 4.267, random 3-SAT undergoes a sharp SAT→UNSAT phase transition where solutions shatter into clusters and frozen backbone variables maximize search difficulty.',
          visual: <PhaseTransitionSvg />,
          notes: (
            <>
              <p>
                Consider drawing <MathFormula tex="m" /> random 3-literal clauses uniformly over <MathFormula tex="n" />{' '}
                variables, and define the clause-to-variable density <MathFormula tex="\alpha = m / n" />. Intuitively,
                you might expect larger <MathFormula tex="m" /> to always make problems harder. The opposite happens!
              </p>
              <ul>
                <li>
                  <strong>Under-constrained (<MathFormula tex="\alpha < 4.26" />):</strong> So many satisfying
                  assignments exist that local search (WalkSAT) or CDCL stumbles into one almost immediately.
                </li>
                <li>
                  <strong>Critical Cliff (<MathFormula tex="\alpha_c \approx 4.267" />):</strong> As{' '}
                  <MathFormula tex="n \to \infty" />, <MathFormula tex="P(\text{SAT})" /> drops like a step function
                  from 1 to 0! Near <MathFormula tex="4.26" />, satisfying assignments fracture into disconnected
                  clusters and a macroscopic <strong>backbone</strong> of variables becomes frozen to a single polarity
                  across all surviving models — forcing CDCL to backtrack massively before spotting contradictions.
                </li>
                <li>
                  <strong>Over-constrained (<MathFormula tex="\alpha > 4.26" />):</strong> Clauses contradict each other
                  rapidly, producing short resolution refutations.
                </li>
              </ul>
            </>
          ),
        },
        {
          id: 'kissat-cadical-inprocessing',
          title: 'Kissat & CaDiCaL Architecture: Inprocessing & Proof Verification',
          subtitle: 'Interleaving CDCL search with Bounded Variable Elimination, Vivification, and DRAT/LRAT proofs.',
          tag: '2024–2026 SOTA',
          takeaway: 'Modern winners like Kissat and CaDiCaL treat formula simplification not as a one-shot preprocessor, but as an interleaved inprocessing loop backed by verifiable DRAT/LRAT proofs.',
          visual: <ModernSolverPipelineSvg />,
          notes: (
            <>
              <p>
                Armin Biere’s <strong>Kissat</strong> (low-level C, packed memory layout for raw speed) and{' '}
                <strong>CaDiCaL</strong> (clean C++ with rich IPASIR-UP incremental user-propagator callbacks) dominate
                the annual SAT Competitions. Their edge comes from aggressive <strong>inprocessing</strong> at Decision
                Level 0:
              </p>
              <ul>
                <li>
                  <strong>BVE (Bounded Variable Elimination):</strong> Resolve out variable <MathFormula tex="x" />{' '}
                  completely if replacing <MathFormula tex="x" /> with all resolvents shrinks total clause/literal
                  count.
                </li>
                <li>
                  <strong>Vivification:</strong> Temporarily assume negated literals of a learned clause one by one; if
                  BCP hits a conflict early, drop the remaining literals — shrinking clauses dynamically!
                </li>
                <li>
                  <strong>Chronological Backtracking Hybrid (Nadel &amp; Ryvchin / CaDiCaL):</strong> When a conflict’s
                  backjump distance is huge, sometimes stepping back chronologically preserves valuable partial work.
                </li>
                <li>
                  <strong>DRAT / LRAT Proof Logging:</strong> Every UNSAT verdict emits a machine-checkable proof
                  certificate verified by an independent tiny checker (<code>drat-trim</code> / CakeML), guaranteeing
                  zero solver bugs!
                </li>
              </ul>
            </>
          ),
        },
        {
          id: 'maxsat-and-tuning',
          title: 'MaxSAT Optimization & Production Solver Tuning',
          subtitle: 'Encoding AI preferences, soft constraints, and tuning Kissat/CaDiCaL/RC2 in production.',
          tag: 'Optimization & Tuning',
          fragments: 2,
          takeaway:
            'MaxSAT splits constraints into mandatory hard clauses and weighted soft clauses — solved via core-guided OLL/RC2 loops over an incremental SAT engine.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.65rem' }}>
              <div className="lab-grid-2">
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box" style={{ minWidth: 0, borderTop: '3px solid var(--accent)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--accent)' }}>
                      Weighted Partial MaxSAT &amp; Core-Guided RC2
                    </div>
                    <ul style={{ margin: 0, paddingLeft: '1.15rem', fontSize: '0.81rem', color: 'var(--text-secondary)' }}>
                      <li>
                        <strong>Hard clauses</strong> (weight <MathFormula tex="\infty" />): Must hold (e.g. “no two
                        flights on same runway simultaneously”).
                      </li>
                      <li>
                        <strong>Soft clauses</strong> (weight <MathFormula tex="w_i" />): Add selector literal{' '}
                        <MathFormula tex="\neg s_i" /> to soft clause <MathFormula tex="C_i" /> and minimize{' '}
                        <MathFormula tex="\sum w_i s_i" />.
                      </li>
                      <li>
                        <strong>RC2 / OLL Core-Guided Loop:</strong> Solve assuming all <MathFormula tex="s_i=0" />. If
                        UNSAT, extract the <strong>unsatisfiable core</strong> (e.g.{' '}
                        <MathFormula tex="\{s_1, s_2, s_3\}" />), add a cardinality constraint{' '}
                        <MathFormula tex="s_1 + s_2 + s_3 \ge 1" /> via Totalizer, pay minimum core weight, and repeat!
                      </li>
                    </ul>
                  </div>
                </Fragment>

                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box" style={{ minWidth: 0, borderTop: '3px solid var(--ok)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--ok)' }}>
                      Staff Tuning Playbook (Kissat / CaDiCaL)
                    </div>
                    <ul style={{ margin: 0, paddingLeft: '1.15rem', fontSize: '0.81rem', color: 'var(--text-secondary)' }}>
                      <li>
                        <strong>SAT-heavy instances (scheduling, finding a valid plan):</strong> Use CaDiCaL/Kissat{' '}
                        <code>--sat</code> preset (longer Luby-like stable phases + target phasing, less aggressive
                        inprocessing).
                      </li>
                      <li>
                        <strong>UNSAT-heavy instances (bounded planning proof, equivalence checking):</strong> Use{' '}
                        <code>--unsat</code> preset (rapid Glucose restarts + frequent vivification/probing).
                      </li>
                      <li>
                        <strong>Incremental queries (planning horizons, RC2):</strong> Use <strong>CaDiCaL</strong> (or
                        PySAT wrapper) with <code>assume()</code> rather than Kissat, since Kissat targets single-shot
                        files.
                      </li>
                    </ul>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                Real AI systems rarely ask purely binary SAT questions — they want the <em>cheapest</em>,{' '}
                <em>shortest</em>, or <em>least-violating</em> valid solution. <strong>Weighted Partial MaxSAT</strong>{' '}
                bridges that gap: every soft clause <MathFormula tex="C_i" /> gets an assumption variable{' '}
                <MathFormula tex="s_i" /> (<MathFormula tex="C_i \lor s_i" />). Core-guided solvers like{' '}
                <strong>RC2</strong> (Ignatiev et al.) repeatedly call an incremental SAT solver like CaDiCaL assuming{' '}
                <code>s_i = False</code>; whenever SAT returns an UNSAT core, RC2 knows at least one soft clause in that
                core <em>must</em> be relaxed!
              </p>
              <Callout kind="production" title="Staff Triage: Why Did My SAT Encoding Time Out?">
                90% of production SAT timeouts are encoding bugs, not solver weakness: (1) naive pairwise{' '}
                <MathFormula tex="O(n^2)" /> at-most-one constraints instead of linear <MathFormula tex="O(n)" />{' '}
                sequential-counter / Sinz / Commander encodings, (2) ignoring symmetry breaking (leaving identical
                robots/machines permutable <MathFormula tex="k!" /> ways), or (3) running non-incremental Kissat inside
                a loop instead of incremental CaDiCaL.
              </Callout>
            </>
          ),
        },
        {
          id: 'check-phase-transition-tuning',
          title: 'Retrieval Check: Phase Transition & Solver Selection',
          subtitle: 'Diagnose where random 3-SAT peaks and which solver/preset fits incremental MaxSAT.',
          tag: 'Retrieval Check',
          visual: (
            <CheckQuestion
              scenario="Your team runs a core-guided MaxSAT (RC2) loop to optimize an AI delivery schedule, calling a SAT oracle hundreds of times with changing assumption literals while adding cardinality constraints incrementally."
              prompt="Which SAT oracle and configuration fits best, and why?"
              options={[
                {
                  id: 'a',
                  label: 'Re-launch Kissat from disk on a fresh DIMACS file every iteration because Kissat is fastest on single-shot benchmarks',
                  detail: 'Kissat ignores incremental state between calls',
                },
                {
                  id: 'b',
                  label: 'Add random dummy clauses until the clause-to-variable ratio hits α = 4.267 for maximum propagation',
                  detail: 'The 4.26 phase transition accelerates SAT search',
                },
                {
                  id: 'c',
                  label: 'Replace 2WL with counter-based BCP so assumption literals decrement cleanly',
                  detail: 'Counters outperform 2WL under incremental assumptions',
                },
                {
                  id: 'd',
                  label: 'Use incremental CaDiCaL (IPASIR / PySAT) preserving learned clauses and VSIDS state across assumption calls, paired with linear O(n) cardinality encodings',
                  detail: 'Incremental assumptions reuse learned clauses across RC2 iterations without re-parsing DIMACS',
                },
              ]}
              correctId="d"
              explanation="Core-guided MaxSAT makes dozens to hundreds of closely related incremental queries. Incremental CaDiCaL preserves all learned clauses, watch structures, and VSIDS scores across solve(assumptions=...) calls, whereas re-launching a standalone process throws away all learned clauses on every iteration. (And α = 4.267 is the hardest random 3-SAT peak, never a target!)"
            />
          ),
          notes: (
            <p>
              With Chapter 5 complete, you understand propositional reasoning end-to-end — from resolution refutation and
              Tseitin CNF to 1-UIP, 2WL, LBD, and MaxSAT. Next in Chapter 6, we lift logic from propositional atoms to
              First-Order objects, quantifiers, unification, and modern neuro-symbolic proof assistants.
            </p>
          ),
        },
      ],
    },
  ],
};
