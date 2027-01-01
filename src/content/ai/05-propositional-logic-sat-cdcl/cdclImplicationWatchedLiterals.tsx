import type { Topic } from '@/types/content';
import { Callout } from '@/components/Callout';
import { CheckQuestion, Derivation, Fragment, MathFormula, StateTrace } from '@/primitives';
import { CdclImplicationGraphLab } from './labs/CdclImplicationGraphLab';

function ImplicationCutSvg() {
  return (
    <svg
      viewBox="0 0 820 236"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 820, margin: '0 auto' }}
      role="img"
      aria-label="CDCL implication graph showing earlier decision levels, current conflict level, 1-UIP bottleneck cut, and conflict node kappa"
    >
      <defs>
        <marker id="igArr" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="5" markerHeight="5" orient="auto">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--text-muted)" />
        </marker>
        <marker id="igArrRed" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="5" markerHeight="5" orient="auto">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--danger)" />
        </marker>
      </defs>

      {/* Reason side vs Conflict side */}
      <rect x="14" y="14" width="388" height="208" rx="10" fill="var(--bg-subtle)" stroke="var(--border-strong)" strokeWidth="1.4" />
      <text x="30" y="34" fontSize="11" fontWeight="700" fill="var(--text)">
        Reason Side (Includes Earlier Levels + 1-UIP)
      </text>

      <rect x="424" y="14" width="382" height="208" rx="10" fill="var(--danger-soft)" stroke="var(--danger-border)" strokeWidth="1.4" />
      <text x="440" y="34" fontSize="11" fontWeight="700" fill="var(--danger)">
        Conflict Side (Strictly Current Decision Level)
      </text>

      {/* Cut line */}
      <path d="M 413 10 Q 425 118 413 226" fill="none" stroke="var(--warn)" strokeWidth="3" strokeDasharray="6 4" />
      <rect x="358" y="196" width="110" height="22" rx="4" fill="var(--warn-soft)" stroke="var(--warn)" />
      <text x="413" y="211" textAnchor="middle" fontSize="9.5" fontWeight="700" fill="var(--warn)">
        1-UIP Cut
      </text>

      {/* Nodes */}
      <rect x="34" y="54" width="84" height="36" rx="5" fill="var(--accent-soft)" stroke="var(--accent)" strokeWidth="1.5" />
      <text x="76" y="76" textAnchor="middle" fontSize="10.2" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--accent)">
        x₁ @ 1
      </text>

      <rect x="34" y="138" width="84" height="36" rx="5" fill="var(--accent-soft)" stroke="var(--accent)" strokeWidth="1.5" />
      <text x="76" y="160" textAnchor="middle" fontSize="10.2" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--accent)">
        x₂ @ 3
      </text>

      <rect x="166" y="138" width="84" height="36" rx="14" fill="var(--ok-soft)" stroke="var(--ok)" strokeWidth="1.5" />
      <text x="208" y="160" textAnchor="middle" fontSize="10.2" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--ok)">
        x₃ @ 3
      </text>

      <rect x="292" y="102" width="94" height="40" rx="14" fill="var(--warn-soft)" stroke="var(--warn)" strokeWidth="2.3" />
      <text x="339" y="120" textAnchor="middle" fontSize="10.5" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--warn)">
        x₄ @ 3
      </text>
      <text x="339" y="134" textAnchor="middle" fontSize="8.2" fontWeight="700" fill="var(--warn)">
        1-UIP Dominator
      </text>

      <rect x="466" y="76" width="90" height="36" rx="14" fill="var(--ok-soft)" stroke="var(--ok)" strokeWidth="1.5" />
      <text x="511" y="98" textAnchor="middle" fontSize="10.2" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--ok)">
        x₅ @ 3
      </text>

      <rect x="466" y="142" width="90" height="36" rx="14" fill="var(--ok-soft)" stroke="var(--ok)" strokeWidth="1.5" />
      <text x="511" y="164" textAnchor="middle" fontSize="10.2" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--ok)">
        x₆ @ 3
      </text>

      <rect x="646" y="108" width="128" height="40" rx="8" fill="var(--danger-soft)" stroke="var(--danger)" strokeWidth="2" />
      <text x="710" y="132" textAnchor="middle" fontSize="11" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--danger)">
        Conflict κ
      </text>

      {/* Edges */}
      <line x1="118" y1="156" x2="164" y2="156" stroke="var(--text-muted)" strokeWidth="1.5" markerEnd="url(#igArr)" />
      <line x1="118" y1="76" x2="290" y2="116" stroke="var(--text-muted)" strokeWidth="1.5" markerEnd="url(#igArr)" />
      <line x1="250" y1="150" x2="290" y2="130" stroke="var(--text-muted)" strokeWidth="1.5" markerEnd="url(#igArr)" />
      <line x1="386" y1="114" x2="464" y2="96" stroke="var(--text-muted)" strokeWidth="1.6" markerEnd="url(#igArr)" />
      <line x1="386" y1="130" x2="464" y2="158" stroke="var(--text-muted)" strokeWidth="1.6" markerEnd="url(#igArr)" />
      <line x1="556" y1="96" x2="644" y2="122" stroke="var(--danger)" strokeWidth="1.8" markerEnd="url(#igArrRed)" />
      <line x1="556" y1="158" x2="644" y2="136" stroke="var(--danger)" strokeWidth="1.8" markerEnd="url(#igArrRed)" />
    </svg>
  );
}

function TwoWatchedLiteralsSvg() {
  return (
    <svg
      viewBox="0 0 820 220"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 820, margin: '0 auto' }}
      role="img"
      aria-label="Two-Watched-Literals data structure showing watch lists per literal and clause swap during propagation without unwatching on backtrack"
    >
      <defs>
        <marker id="wlArr" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="5" markerHeight="5" orient="auto">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--accent)" />
        </marker>
        <marker id="wlArrOk" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="5" markerHeight="5" orient="auto">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--ok)" />
        </marker>
      </defs>

      {/* Left: Watch Lists */}
      <rect x="14" y="12" width="236" height="196" rx="10" fill="var(--bg-elevated)" stroke="var(--accent-border)" strokeWidth="1.6" />
      <text x="30" y="34" fontSize="11" fontWeight="700" fill="var(--accent)">
        Watch Index (by Falsified Lit)
      </text>
      <text x="30" y="50" fontSize="9.2" fill="var(--text-muted)">
        Assigning x₁=T only scans watches[¬x₁]
      </text>

      <rect x="30" y="64" width="204" height="32" rx="6" fill="var(--danger-soft)" stroke="var(--danger-border)" />
      <text x="42" y="84" fontSize="9.8" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--danger)">
        watch[¬x₁] → [C₁, C₄]
      </text>

      <rect x="30" y="106" width="204" height="32" rx="6" fill="var(--bg-subtle)" stroke="var(--border-strong)" />
      <text x="42" y="126" fontSize="9.8" fontFamily="var(--font-mono)" fill="var(--text)">
        watch[x₂]  → [C₁]
      </text>

      <rect x="30" y="148" width="204" height="32" rx="6" fill="var(--bg-subtle)" stroke="var(--border-strong)" />
      <text x="42" y="168" fontSize="9.8" fontFamily="var(--font-mono)" fill="var(--text)">
        watch[x₃]  → [C₂]
      </text>

      {/* Right: Clause C1 internal swap */}
      <rect x="274" y="12" width="532" height="196" rx="10" fill="var(--bg-elevated)" stroke="var(--ok)" strokeWidth="1.6" />
      <text x="292" y="34" fontSize="11" fontWeight="700" fill="var(--ok)">
        Clause C₁ Contiguous Array: Swap-on-False, Zero-Work Backtrack
      </text>

      {/* Before */}
      <text x="292" y="60" fontSize="9.6" fontWeight="700" fill="var(--text-muted)">
        Before x₁ = True (C₁ watches c[0]=¬x₁ and c[1]=x₂):
      </text>
      {[
        { lit: '¬x₁ ★', tone: 'danger', x: 292 },
        { lit: 'x₂ ★', tone: 'accent', x: 392 },
        { lit: 'x₅ (?)', tone: 'ok', x: 492 },
        { lit: '¬x₇ (?)', tone: 'subtle', x: 592 },
      ].map((cell) => (
        <g key={cell.lit}>
          <rect
            x={cell.x}
            y="70"
            width="92"
            height="32"
            rx="5"
            fill={cell.tone === 'subtle' ? 'var(--bg-subtle)' : `var(--${cell.tone}-soft)`}
            stroke={cell.tone === 'subtle' ? 'var(--border-strong)' : `var(--${cell.tone})`}
          />
          <text x={cell.x + 46} y="90" textAnchor="middle" fontSize="9.8" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
            {cell.lit}
          </text>
        </g>
      ))}

      <line x1="538" y1="104" x2="338" y2="132" stroke="var(--ok)" strokeWidth="1.8" markerEnd="url(#wlArrOk)" />
      <text x="456" y="124" fontSize="8.8" fontWeight="700" fill="var(--ok)">
        Find non-False x₅ and swap into c[0]!
      </text>

      {/* After */}
      <text x="292" y="150" fontSize="9.6" fontWeight="700" fill="var(--text-muted)">
        After Swap (watches c[0]=x₅ and c[1]=x₂ — NO unit prop needed!):
      </text>
      {[
        { lit: 'x₅ ★', tone: 'ok', x: 292 },
        { lit: 'x₂ ★', tone: 'accent', x: 392 },
        { lit: '¬x₁ (F)', tone: 'subtle', x: 492 },
        { lit: '¬x₇ (?)', tone: 'subtle', x: 592 },
      ].map((cell) => (
        <g key={`after-${cell.lit}`}>
          <rect
            x={cell.x}
            y="160"
            width="92"
            height="32"
            rx="5"
            fill={cell.tone === 'subtle' ? 'var(--bg-subtle)' : `var(--${cell.tone}-soft)`}
            stroke={cell.tone === 'subtle' ? 'var(--border-strong)' : `var(--${cell.tone})`}
          />
          <text x={cell.x + 46} y="180" textAnchor="middle" fontSize="9.8" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
            {cell.lit}
          </text>
        </g>
      ))}

      <text x="742" y="180" textAnchor="middle" fontSize="8.8" fontWeight="700" fill="var(--ok)">
        Unchanged on backtrack!
      </text>
    </svg>
  );
}

export const cdclImplicationWatchedLiteralsTopic: Topic = {
  id: 'cdcl-implication-watched-literals',
  number: '5.2',
  title: 'CDCL, 1-UIP Implication Graphs & Two-Watched-Literals',
  summary:
    'Understand the two algorithmic breakthroughs behind modern SAT solvers: 1-UIP conflict clause learning with non-chronological backjumping, and Two-Watched-Literals cache-friendly BCP.',
  status: 'ready',
  sections: [
    {
      id: 'cdcl-1uip-implication-graph',
      number: '5.2.1',
      title: 'CDCL, 1-UIP Implication Graphs & Backjumping',
      depth: 'internals',
      summary:
        'Build implication graphs from BCP trails, locate the First Unique Implication Point (1-UIP), derive asserting learned clauses, and backjump over irrelevant decision levels.',
      prerequisites: ['Section 5.1.3 (DPLL & BCP)'],
      terms: ['CDCL', 'trail', 'decision level', 'implication graph', '1-UIP', 'asserting clause', 'assertion level', 'backjumping'],
      slides: [
        {
          id: 'cdcl-vocabulary-primer',
          title: 'Conflict-Driven Clause Learning (CDCL): Turning Failures into Rules',
          subtitle: 'Every conflict diagnoses the exact minimal cause and jumps past irrelevant decisions.',
          tag: 'Motivation & Primer',
          fragments: 2,
          takeaway:
            'CDCL records why every propagated literal was forced in an Implication Graph, letting the solver cut the graph at a conflict and learn a new permanent clause.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.65rem' }}>
              <div
                className="panel-box"
                style={{
                  borderLeft: '3px solid var(--ok)',
                  padding: '0.52rem 0.78rem',
                  fontSize: '0.81rem',
                  color: 'var(--text-secondary)',
                }}
              >
                <strong style={{ color: 'var(--ok)' }}>Core Idea:</strong> When DPLL hits a contradiction, it forgets
                what happened. <strong>CDCL</strong> (Marques-Silva &amp; Sakallah, GRASP 1996; Moskewicz et al., Chaff
                2001) asks: <em>“Which small subset of earlier decisions actually caused this conflict?”</em> It encodes
                that forbidden combination as a brand-new clause added to the database, then jumps straight back to the
                highest level that can immediately flip the conflict!
              </div>

              <div className="lab-grid-2">
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box" style={{ minWidth: 0, borderTop: '3px solid var(--accent)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--accent)' }}>
                      Trail &amp; Graph Vocabulary
                    </div>
                    <ul style={{ margin: 0, paddingLeft: '1.15rem', fontSize: '0.81rem', color: 'var(--text-secondary)' }}>
                      <li>
                        <strong>Decision Level (DL):</strong> Counter incremented on each guessed decision (DL 0 = unit
                        clauses forced before any guess).
                      </li>
                      <li>
                        <strong>Trail:</strong> Ordered stack of assigned literals, tagged with their DL and{' '}
                        <strong>Reason (Antecedent) Clause</strong> (or <code>Decision</code>).
                      </li>
                      <li>
                        <strong>Implication Graph:</strong> DAG where edges <MathFormula tex="u \to v" /> mean{' '}
                        <MathFormula tex="u" /> helped force <MathFormula tex="v" /> via <MathFormula tex="v" />’s
                        reason clause.
                      </li>
                    </ul>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box" style={{ minWidth: 0, borderTop: '3px solid var(--warn)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--warn)' }}>
                      1-UIP &amp; Asserting Clause Vocabulary
                    </div>
                    <ul style={{ margin: 0, paddingLeft: '1.15rem', fontSize: '0.81rem', color: 'var(--text-secondary)' }}>
                      <li>
                        <strong>UIP (Unique Implication Point):</strong> A node at the current conflict DL through which{' '}
                        <em>every</em> path from the current decision to conflict <MathFormula tex="\kappa" /> passes.
                      </li>
                      <li>
                        <strong>1-UIP:</strong> The UIP <em>closest</em> to the conflict node <MathFormula tex="\kappa" />.
                      </li>
                      <li>
                        <strong>Asserting Clause:</strong> A learned clause with <em>strictly one</em> literal at the
                        conflict DL — guaranteeing instant unit propagation after backjumping to the{' '}
                        <strong>Assertion Level</strong> (2nd-highest DL in the clause)!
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
                Every modern CDCL solver (MiniSat, Glucose, CaDiCaL, Kissat, Z3’s SAT core) revolves around the{' '}
                <strong>1-UIP</strong> scheme. Why 1-UIP rather than stopping at the decision variable (All-Decision cut)?
              </p>
              <p>
                Empirical benchmarks by Zhang et al. (2001) proved that the <strong>1-UIP cut</strong> yields shorter,
                stronger learned clauses that stay relevant deeper in the search and preserve unit propagation right at
                the assertion level.
              </p>
            </>
          ),
        },
        {
          id: 'cdcl-1uip-cut-diagram',
          title: 'Anatomy of the 1-UIP Cut in an Implication Graph',
          subtitle: 'Partitioning the implication graph into Reason Side and Conflict Side.',
          tag: 'Graph Geometry',
          takeaway: 'Any cut separating all decisions from conflict κ defines a valid learned clause; the 1-UIP cut places strictly one current-level node right before the cut.',
          visual: <ImplicationCutSvg />,
          notes: (
            <>
              <p>
                Look at the diagram above. Decision <MathFormula tex="x_1" /> happened at DL 1, while{' '}
                <MathFormula tex="x_2" /> is the decision at DL 3. Through propagation, <MathFormula tex="x_1" /> and{' '}
                <MathFormula tex="x_3" /> jointly imply <MathFormula tex="x_4" />, which then fans out to{' '}
                <MathFormula tex="x_5" /> and <MathFormula tex="x_6" />, triggering conflict <MathFormula tex="\kappa" />.
              </p>
              <p>
                Notice that <MathFormula tex="x_4" /> is an <em>implied</em> node (not the decision <MathFormula tex="x_2" />
                ), yet every path from <MathFormula tex="x_2" /> to <MathFormula tex="\kappa" /> must pass through{' '}
                <MathFormula tex="x_4" />! That makes <MathFormula tex="x_4" /> the <strong>1-UIP</strong>. Cutting
                immediately after <MathFormula tex="x_4" /> isolates <MathFormula tex="x_4" /> on the reason side,
                yielding the tight unit learned clause <MathFormula tex="(\neg x_4)" /> instead of a weaker multi-literal
                clause <MathFormula tex="(\neg x_1 \lor \neg x_2)" />!
              </p>
            </>
          ),
        },
        {
          id: 'cdcl-1uip-derivation',
          title: 'Worked Hand Derivation: Computing the 1-UIP Learned Clause',
          subtitle: 'Resolving backwards along the trail until strictly one literal remains at the conflict decision level.',
          tag: 'Worked Derivation',
          takeaway: 'Algorithmically, 1-UIP analysis is simply reverse-trail resolution starting from the falsified conflict clause.',
          visual: (
            <Derivation
              title="Reverse-Trail 1-UIP Resolution (from Figure above)"
              steps={[
                {
                  label: 'Start with the Falsified Conflict Clause',
                  tex: 'C_{\\text{cur}} = (\\neg x_5@3 \\lor \\neg x_6@3) \\quad [\\text{count at DL 3} = 2]',
                  note: 'Count how many literals belong to the current conflict decision level (DL 3). Since 2 > 1, we are not at 1-UIP yet.',
                },
                {
                  label: 'Pop Latest Trail Node at DL 3 (x₆) & Resolve with Reason(x₆)',
                  tex: '(\\neg x_5@3 \\lor \\neg x_6@3) \\bowtie (\\neg x_4@3 \\lor x_6@3) \\implies (\\neg x_4@3 \\lor \\neg x_5@3) \\quad [\\text{count} = 2]',
                  note: 'We resolve on x₆ using its antecedent clause. Still 2 literals at DL 3 (¬x₄ and ¬x₅).',
                },
                {
                  label: 'Pop Next Trail Node at DL 3 (x₅) & Resolve with Reason(x₅)',
                  tex: '(\\neg x_4@3 \\lor \\neg x_5@3) \\bowtie (\\neg x_4@3 \\lor x_5@3) \\implies (\\neg x_4@3) \\quad [\\text{count at DL 3} = 1!]',
                  note: 'Duplicate ¬x₄ merges! Now ONLY 1 literal remains at DL 3 — stop immediately!',
                },
                {
                  label: 'Compute Learned Clause & Assertion Level',
                  tex: 'C_{\\text{learned}} = (\\neg x_4), \\qquad \\text{Assertion Level} = \\max_{\\ell \\in C_{\\text{learned}} \\setminus \\{1\\text{-UIP}\\}} \\text{DL}(\\ell) = 0',
                  note: 'No other literals exist in C_learned, so assertion level defaults to 0. Backjump to DL 0 and force ¬x₄ permanently!',
                },
              ]}
            />
          ),
          notes: (
            <p>
              In general, when <MathFormula tex="C_{\text{learned}}" /> has other literals from earlier levels (for
              instance <MathFormula tex="(\neg x_1@1 \lor \neg x_4@3)" />), the assertion level is the{' '}
              <strong>second-highest decision level</strong> in <MathFormula tex="C_{\text{learned}}" /> (here DL 1).
              Unwinding all decisions down to DL 1 leaves <MathFormula tex="\neg x_1" /> False and{' '}
              <MathFormula tex="\neg x_4" /> unassigned — making <MathFormula tex="C_{\text{learned}}" /> immediately{' '}
              <strong>unit</strong> at DL 1!
            </p>
          ),
        },
        {
          id: 'cdcl-interactive-lab-slide',
          title: 'Interactive Lab: 1-UIP Implication Graph & Watch Lists',
          subtitle: 'Step through diamond conflicts, non-chronological backjumps, and mid-graph 1-UIP cuts.',
          tag: 'Interactive Lab',
          takeaway: 'Experiment with both presets to verify how 1-UIP resolution stops at the closest dominator of κ and skips unrelated decision levels.',
          visual: <CdclImplicationGraphLab />,
          notes: (
            <p>
              Try both presets inside the lab above. In <strong>Preset A</strong>, watch how Decision Level 2 (
              <code>x7, x8</code>) is completely bypassed when backjumping from DL 3 to DL 1. In <strong>Preset B</strong>
              , toggle the 2WL watch table and verify that stopping at the mid-graph dominator <code>x4</code> learns a
              stronger unit clause than stopping at decision <code>x2</code>.
            </p>
          ),
        },
        {
          id: 'check-1uip-assertion-level',
          title: 'Retrieval Check: 1-UIP Learned Clause & Assertion Level',
          subtitle: 'Determine the exact backjump target from a learned clause.',
          tag: 'Retrieval Check',
          visual: (
            <CheckQuestion
              scenario="A CDCL solver is at Decision Level 6 and hits a conflict. Reverse-trail resolution stops at 1-UIP with learned clause C = (x₂@1 ∨ ¬x₉@4 ∨ ¬x₁₄@6)."
              prompt="To which Decision Level does the solver backjump, and what happens immediately after?"
              options={[
                {
                  id: 'a',
                  label: 'Backjump to DL 4, and immediately unit-propagate ¬x₁₄ = True at DL 4',
                  detail: 'Assertion level is the second-highest decision level in C (max of {1, 4} = 4)',
                },
                {
                  id: 'b',
                  label: 'Backjump to DL 5, and flip the decision made at DL 5',
                  detail: 'Chronological step back by one level',
                },
                {
                  id: 'c',
                  label: 'Backjump to DL 1, erasing DL 2..6 completely',
                  detail: 'Jump to the lowest decision level present in C',
                },
                {
                  id: 'd',
                  label: 'Backjump to DL 0 because every learned clause starts as a unit clause',
                  detail: 'All learned clauses reset the solver to DL 0',
                },
              ]}
              correctId="a"
              explanation="The literals in C sit at levels {1, 4, 6}. The 1-UIP literal is ¬x₁₄@6, and the second-highest level (Assertion Level) is 4. After backjumping to DL 4, x₂@1 is False and ¬x₉@4 is False, so C immediately becomes unit and forces ¬x₁₄ = True at DL 4!"
            />
          ),
          notes: (
            <p>
              Notice how clean that invariant is: jumping to DL 4 keeps <code>x₂</code> and <code>x₉</code> falsified
              while resetting <code>x₁₄</code> to unassigned — turning the newly learned clause into an instant unit
              propagation!
            </p>
          ),
        },
      ],
    },
    {
      id: 'two-watched-literals-bcp',
      number: '5.2.2',
      title: 'Two-Watched-Literals Cache-Friendly Unit Propagation',
      depth: 'internals',
      summary:
        'Eliminate backtrack bookkeeping overhead and L1/L2 cache thrashing in unit propagation using the Two-Watched-Literals invariant.',
      prerequisites: ['Section 5.2.1 (CDCL backjumping)'],
      terms: ['Two-Watched-Literals', '2WL', 'watch list', 'lazy invariant', 'zero-work backtrack', 'blocking literal'],
      slides: [
        {
          id: 'twl-why-counters-fail',
          title: 'Why Clause Counters Destroy CPU Cache Performance',
          subtitle: 'BCP consumes ~85% of SAT solver runtime — touching clauses on backtrack is fatal.',
          tag: 'Systems Bottleneck',
          takeaway: 'Maintaining false-literal counters forces the solver to touch thousands of clauses twice (on assign AND on unassign), thrashing CPU caches.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.65rem' }}>
              <div className="lab-grid-2">
                <div className="panel-box" style={{ minWidth: 0, borderTop: '3px solid var(--danger)' }}>
                  <div className="panel-box-title" style={{ color: 'var(--danger)' }}>
                    Naive Counter-Based BCP
                  </div>
                  <ul style={{ margin: 0, paddingLeft: '1.15rem', fontSize: '0.82rem', color: 'var(--text-secondary)' }}>
                    <li>Stores <code>num_false</code> and <code>num_true</code> per clause.</li>
                    <li>
                      When <code>x = True</code>, visits <strong>every</strong> clause containing <code>¬x</code> to
                      increment <code>num_false</code>.
                    </li>
                    <li>
                      When backjumping 100 literals, must visit all those clauses <em>again</em> to decrement{' '}
                      <code>num_false</code>!
                    </li>
                    <li>Every random pointer hop misses L1/L2 cache (~50–100 ns per DRAM fetch).</li>
                  </ul>
                </div>

                <div className="panel-box" style={{ minWidth: 0, borderTop: '3px solid var(--ok)' }}>
                  <div className="panel-box-title" style={{ color: 'var(--ok)' }}>
                    Two-Watched-Literals (2WL) Invariant
                  </div>
                  <ul style={{ margin: 0, paddingLeft: '1.15rem', fontSize: '0.82rem', color: 'var(--text-secondary)' }}>
                    <li>
                      Every non-unit clause <MathFormula tex="C" /> picks <strong>just two</strong> literals{' '}
                      <MathFormula tex="c[0], c[1]" /> to watch.
                    </li>
                    <li>
                      <strong>Invariant:</strong> Neither watched literal is <code>False</code> unless{' '}
                      <MathFormula tex="C" /> is already satisfied (or unit/conflict).
                    </li>
                    <li>
                      Unwatched literals becoming <code>False</code> trigger <strong>zero</strong> clause visits!
                    </li>
                    <li>
                      <strong>Backtracking is O(1) per clause:</strong> unassigning a literal cannot break the invariant,
                      so watches are <em>never</em> undone!
                    </li>
                  </ul>
                </div>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                Introduced in <strong>Chaff</strong> (Moskewicz et al., 2001), the{' '}
                <strong>Two-Watched-Literals (2WL)</strong> scheme is arguably the single biggest constant-factor speedup
                in SAT history. Think about the pigeonhole principle or a 20-literal clause: a clause can only become{' '}
                <em>unit</em> after 19 of its literals are False.
              </p>
              <p>
                So why monitor all 20? If you keep your eyes on <em>any two</em> non-false literals, the clause cannot
                possibly be unit or falsified as long as both watched literals stay non-false! Assigning the other 18
                literals completely ignores this clause.
              </p>
            </>
          ),
        },
        {
          id: 'twl-memory-diagram',
          title: '2WL Watch-List Mechanics & Swap-in-Place Layout',
          subtitle: 'Storing watched literals at c[0] and c[1] enables contiguous cache-line scans.',
          tag: 'Data Structure',
          takeaway: 'Keep the two watched literals at indices c[0] and c[1] inside the clause vector — and cache a "blocking literal" inside the watch entry to skip fetching the clause altogether when satisfied!',
          visual: <TwoWatchedLiteralsSvg />,
          notes: (
            <>
              <p>
                Look at the swap-in-place layout on the right side of the diagram. When <MathFormula tex="x_1 = \text{True}" />{' '}
                falsifies <MathFormula tex="\neg x_1" />, the solver scans <code>watch[¬x₁]</code> and finds clause{' '}
                <MathFormula tex="C_1" />.
              </p>
              <ol>
                <li>
                  First check the other watched literal <MathFormula tex="c[1] = x_2" />. If <MathFormula tex="c[1]" /> is
                  already <code>True</code>, <MathFormula tex="C_1" /> is satisfied — move on immediately!
                </li>
                <li>
                  Otherwise scan <MathFormula tex="c[2 \dots k-1]" /> for any literal that is <strong>not False</strong>{' '}
                  (True or unassigned). Here <MathFormula tex="x_5" /> is unassigned, so swap <MathFormula tex="x_5" />{' '}
                  into <MathFormula tex="c[0]" /> and move <MathFormula tex="C_1" /> to <code>watch[x₅]</code>.
                </li>
                <li>
                  If <em>every</em> literal in <MathFormula tex="c[2 \dots k-1]" /> is False, then <MathFormula tex="c[1]" />{' '}
                  is the last survivor: if <MathFormula tex="c[1]" /> is unassigned, <strong>propagate</strong>{' '}
                  <MathFormula tex="c[1] = \text{True}" />; if <MathFormula tex="c[1]" /> is also False, raise{' '}
                  <strong>Conflict</strong>!
                </li>
              </ol>
              <Callout kind="production" title="Blocking Literals (MiniSat / Kissat Optimization)">
                Modern solvers store a 32-bit <strong>blocking literal</strong> (typically <MathFormula tex="c[1]" /> or
                another literal in the clause) right alongside the clause pointer inside the watch list array. If that
                blocking literal is already <code>True</code> in the assignment array, BCP skips dereferencing the
                clause memory completely — cutting L2 cache misses by ~40–60%!
              </Callout>
            </>
          ),
        },
        {
          id: 'twl-state-trace',
          title: 'Step-by-Step 2WL State Trace (Including Backjump)',
          subtitle: 'Tracing watch pointers across unwatched falsification, replacement swap, unit propagation, and zero-work backtrack.',
          tag: 'State Trace',
          visual: (
            <StateTrace
              title="2WL Execution on C₁ = (¬x₁ ∨ x₂ ∨ x₅ ∨ ¬x₇)"
              columns={['State / Watch Field', 'Current Value', 'Change']}
              steps={[
                {
                  label: 'Initial',
                  status: 'normal',
                  summary: 'Clause C₁ watches c[0]=¬x₁ and c[1]=x₂. All variables unassigned.',
                  state: {
                    'Assignment': '{}',
                    'c[0], c[1] (Watched)': '¬x₁, x₂',
                    'c[2], c[3] (Unwatched)': 'x₅, ¬x₇',
                    'C₁ Status': '2 non-false watches OK',
                  },
                },
                {
                  label: 'x₇ = True (Unwatched)',
                  status: 'ok',
                  summary: '¬x₇ becomes False, but ¬x₇ is NOT in watch list — C₁ is not even touched!',
                  state: {
                    'Assignment': '{x₇=T}',
                    'c[0], c[1] (Watched)': '¬x₁, x₂',
                    'c[2], c[3] (Unwatched)': 'x₅, ¬x₇(F)',
                    'C₁ Status': 'Zero CPU work!',
                  },
                },
                {
                  label: 'x₁ = True (Watched Falsified)',
                  status: 'normal',
                  summary: '¬x₁ becomes False! Scan c[2..3] → find unassigned x₅ → swap x₅ into c[0].',
                  state: {
                    'Assignment': '{x₇=T, x₁=T}',
                    'c[0], c[1] (Watched)': 'x₅, x₂',
                    'c[2], c[3] (Unwatched)': '¬x₁(F), ¬x₇(F)',
                    'C₁ Status': 'Replaced watch ¬x₁ → x₅',
                  },
                },
                {
                  label: 'x₂ = False (Unit Trigger!)',
                  status: 'fault',
                  summary: 'x₂ becomes False; c[2..3] are both False → no replacement exists → forces x₅ = True!',
                  state: {
                    'Assignment': '{x₇=T, x₁=T, x₂=F, x₅=T}',
                    'c[0], c[1] (Watched)': 'x₅(T), x₂(F)',
                    'c[2], c[3] (Unwatched)': '¬x₁(F), ¬x₇(F)',
                    'C₁ Status': 'Unit propagated x₅ = True',
                  },
                },
                {
                  label: 'Backjump (Unwind x₁, x₂, x₅)',
                  status: 'ok',
                  summary: 'Unassign x₁, x₂, x₅. Watch pointers stay at (x₅, x₂) — BOTH are now unassigned, invariant holds for free!',
                  state: {
                    'Assignment': '{x₇=T}',
                    'c[0], c[1] (Watched)': 'x₅, x₂',
                    'c[2], c[3] (Unwatched)': '¬x₁, ¬x₇(F)',
                    'C₁ Status': 'Zero unwatch work on backtrack!',
                  },
                },
              ]}
            />
          ),
          notes: (
            <p>
              Look closely at Step 5: after unwinding <code>x₁, x₂, x₅</code>, the watched positions are now{' '}
              <code>(x₅, x₂)</code> instead of the original <code>(¬x₁, x₂)</code> — and that is 100% valid! Both{' '}
              <code>x₅</code> and <code>x₂</code> are unassigned (non-False), so the 2WL invariant holds with zero memory
              writes during backtracking.
            </p>
          ),
        },
        {
          id: 'check-twl-invariant',
          title: 'Retrieval Check: Two-Watched-Literals Invariant',
          subtitle: 'Verify what happens when a watched literal becomes False and when a solver backjumps.',
          tag: 'Retrieval Check',
          visual: (
            <CheckQuestion
              scenario="A 5-literal clause C = (a ∨ b ∨ c ∨ d ∨ e) currently watches literals a and b. During search, c, d, and e are all assigned False, and then the solver backjumps, unassigning d and e before assigning a = False."
              prompt="Which statement about C’s Two-Watched-Literals state is TRUE?"
              options={[
                {
                  id: 'a',
                  label: 'When c, d, e became False, the solver had to update C’s watch list three times',
                  detail: 'Any falsified literal in C triggers a watch-list check',
                },
                {
                  id: 'b',
                  label: 'When a becomes False, C scans c, d, e, finds d and e are unassigned, and swaps one (say d) to watch (d, b) with no unit propagation',
                  detail: 'Unwatched falsifications and backjumps require zero watch maintenance; only falsifying a watched literal inspects C',
                },
                {
                  id: 'c',
                  label: 'During the backjump, the solver must restore C’s watch pointers back to their initial positions',
                  detail: 'Watch pointers must always be undone on backjump',
                },
                {
                  id: 'd',
                  label: '2WL only works on 3-SAT clauses because longer clauses need three watches',
                  detail: 'A k-literal clause requires k − 1 watches',
                },
              ]}
              correctId="b"
              explanation="The 2WL invariant only requires two non-false literals at c[0] and c[1]. Assigning c, d, e False never touches C because they are unwatched. Backjumping never touches C either. Only when watched literal a becomes False does BCP inspect C, see d (now unassigned after the backjump), and swap d into the watch slot."
            />
          ),
          notes: (
            <p>
              Note one subtle exception in solvers: unit clauses (length 1) are permanently forced at Decision Level 0,
              and binary clauses (length 2) are often stored in a specialized flat implication list rather than general
              watch structs so binary propagation does not even dereference a clause object!
            </p>
          ),
        },
      ],
    },
  ],
};
