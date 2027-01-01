import type { Topic } from '@/types/content';
import { Callout } from '@/components/Callout';
import { CheckQuestion, CodeWalkthrough, Derivation, Fragment, MathFormula } from '@/primitives';

function MinimaxExpectiminimaxSvg() {
  return (
    <svg
      viewBox="0 0 820 228"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 820, margin: '0 auto' }}
      role="img"
      aria-label="Comparison of deterministic Minimax MAX-MIN game tree and stochastic Expectiminimax tree with chance nodes"
    >
      {/* Left: Deterministic Minimax */}
      <rect x="14" y="12" width="382" height="204" rx="10" fill="var(--bg-elevated)" stroke="var(--accent-border)" strokeWidth="1.6" />
      <text x="32" y="34" fontSize="11.2" fontWeight="700" fill="var(--accent)">
        A. Deterministic Zero-Sum Minimax
      </text>
      <text x="32" y="50" fontSize="9.2" fill="var(--text-muted)">
        MAX maximizes utility; rational opponent MIN minimizes it
      </text>

      {/* Root MAX */}
      <rect x="160" y="64" width="90" height="32" rx="6" fill="var(--accent-soft)" stroke="var(--accent)" strokeWidth="1.8" />
      <text x="205" y="84" textAnchor="middle" fontSize="10" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--accent)">
        MAX = 4
      </text>

      <line x1="185" y1="96" x2="115" y2="122" stroke="var(--accent)" strokeWidth="1.8" />
      <line x1="225" y1="96" x2="295" y2="122" stroke="var(--border-strong)" strokeWidth="1.4" />

      {/* MIN nodes */}
      <rect x="70" y="122" width="90" height="30" rx="6" fill="var(--purple-soft)" stroke="var(--purple)" strokeWidth="1.5" />
      <text x="115" y="141" textAnchor="middle" fontSize="9.6" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--purple)">
        MIN = 4
      </text>
      <rect x="250" y="122" width="90" height="30" rx="6" fill="var(--purple-soft)" stroke="var(--purple)" strokeWidth="1.5" />
      <text x="295" y="141" textAnchor="middle" fontSize="9.6" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--purple)">
        MIN = 2
      </text>

      {/* Leaves */}
      {[
        { x: 64, v: '4', px: 115 },
        { x: 162, v: '9', px: 115 },
        { x: 248, v: '2', px: 295 },
        { x: 342, v: '11', px: 295 },
      ].map((l) => (
        <g key={`${l.x}-${l.v}`}>
          <line x1={l.px} y1="152" x2={l.x} y2="176" stroke="var(--border-strong)" strokeWidth="1.3" />
          <rect x={l.x - 20} y="176" width="40" height="24" rx="5" fill="var(--bg-subtle)" stroke="var(--border-strong)" />
          <text x={l.x} y="192" textAnchor="middle" fontSize="10" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
            {l.v}
          </text>
        </g>
      ))}

      {/* Right: Stochastic Expectiminimax */}
      <rect x="424" y="12" width="382" height="204" rx="10" fill="var(--bg-elevated)" stroke="var(--warn-border)" strokeWidth="1.6" />
      <text x="442" y="34" fontSize="11.2" fontWeight="700" fill="var(--warn)">
        B. Stochastic Expectiminimax (Chance Nodes)
      </text>
      <text x="442" y="50" fontSize="9.2" fill="var(--text-muted)">
        Chance nodes compute expected value Σ pᵢ·V(childᵢ)
      </text>

      <rect x="570" y="64" width="90" height="32" rx="6" fill="var(--accent-soft)" stroke="var(--accent)" strokeWidth="1.8" />
      <text x="615" y="84" textAnchor="middle" fontSize="10" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--accent)">
        MAX = 5.0
      </text>

      <line x1="595" y1="96" x2="525" y2="122" stroke="var(--accent)" strokeWidth="1.8" />
      <line x1="635" y1="96" x2="705" y2="122" stroke="var(--border-strong)" strokeWidth="1.4" />

      {/* Chance nodes (circles!) */}
      <circle cx="525" cy="137" r="18" fill="var(--warn-soft)" stroke="var(--warn)" strokeWidth="1.6" />
      <text x="525" y="141" textAnchor="middle" fontSize="9.4" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--warn)">
        5.0
      </text>
      <circle cx="705" cy="137" r="18" fill="var(--warn-soft)" stroke="var(--warn)" strokeWidth="1.6" />
      <text x="705" y="141" textAnchor="middle" fontSize="9.4" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--warn)">
        4.0
      </text>

      {/* Chance leaves */}
      {[
        { x: 472, v: '2', p: '0.5', px: 525 },
        { x: 572, v: '8', p: '0.5', px: 525 },
        { x: 656, v: '1', p: '0.5', px: 705 },
        { x: 754, v: '7', p: '0.5', px: 705 },
      ].map((l) => (
        <g key={`c-${l.x}`}>
          <line x1={l.px} y1="154" x2={l.x} y2="176" stroke="var(--warn)" strokeWidth="1.3" />
          <text x={(l.px + l.x) / 2 - 10} y="167" fontSize="8" fontFamily="var(--font-mono)" fill="var(--warn)">
            {l.p}
          </text>
          <rect x={l.x - 20} y="176" width="40" height="24" rx="5" fill="var(--bg-subtle)" stroke="var(--border-strong)" />
          <text x={l.x} y="192" textAnchor="middle" fontSize="10" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
            {l.v}
          </text>
        </g>
      ))}
    </svg>
  );
}

const ALPHABETA_PYTHON_CODE = `def alphabeta(state, depth, alpha, beta, maximizing):
    if depth == 0 or state.is_terminal():
        return evaluate(state)

    if maximizing:
        value = -float("inf")
        for move in order_moves(state):  # PV / captures / killers first!
            value = max(value, alphabeta(state.apply(move), depth - 1, alpha, beta, False))
            alpha = max(alpha, value)
            if alpha >= beta:
                break  # Beta-cutoff: MIN above will never allow this branch!
        return value
    else:
        value = float("inf")
        for move in order_moves(state):
            value = min(value, alphabeta(state.apply(move), depth - 1, alpha, beta, True))
            beta = min(beta, value)
            if alpha >= beta:
                break  # Alpha-cutoff: MAX above already has a better >= alpha option!
        return value`;

export const minimaxExpectiminimaxAlphaBetaTopic: Topic = {
  id: 'minimax-expectiminimax-alphabeta',
  number: '7.1',
  title: 'Zero-Sum Game Trees, Minimax, Expectiminimax & Alpha-Beta',
  summary:
    'Formalize adversarial multi-agent planning with Minimax and Expectiminimax, then slash branching complexity from O(bᵐ) to O(bᵐ/²) via Alpha–Beta pruning and move ordering.',
  status: 'ready',
  sections: [
    {
      id: 'zero-sum-minimax-expectiminimax',
      number: '7.1.1',
      title: 'Zero-Sum Game Trees, Minimax & Expectiminimax',
      depth: 'concept',
      summary:
        'Back up optimal adversarial values via Minimax, handle dice/stochasticity via Expectiminimax chance nodes, and respect utility-scale invariance.',
      prerequisites: ['Chapters 2–3 (State-space search trees)'],
      terms: ['zero-sum game', 'ply', 'Minimax', 'Expectiminimax', 'chance node', 'affine invariance'],
      slides: [
        {
          id: 'adversarial-vocab-primer',
          title: 'Adversarial Search: Planning Against an Intelligent Opponent',
          subtitle: 'Unlike single-agent A*, every other move actively tries to ruin your plan.',
          tag: 'Motivation & Primer',
          fragments: 2,
          takeaway:
            'In a two-player zero-sum game, one player’s gain equals the opponent’s loss — turning planning into alternating MAX and MIN optimization.',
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
                <strong style={{ color: 'var(--ok)' }}>Motivating Problem:</strong> In classical A* (Chapter 3), the
                environment sits still while your robot walks toward the goal. In Chess, Go, StarCraft, or automated
                cyber-defense, an active adversary picks counter-moves at every step. Assuming the opponent plays
                randomly is fatal; assuming the opponent plays <em>optimally</em> yields <strong>Minimax</strong>.
              </div>
              <div className="lab-grid-2">
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box" style={{ minWidth: 0, borderTop: '3px solid var(--accent)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--accent)' }}>
                      Deterministic Game Vocabulary
                    </div>
                    <ul style={{ margin: 0, paddingLeft: '1.15rem', fontSize: '0.81rem', color: 'var(--text-secondary)' }}>
                      <li>
                        <strong>Zero-Sum Utility:</strong> <MathFormula tex="U_{\text{MAX}}(s) + U_{\text{MIN}}(s) = 0" />{' '}
                        (e.g., Win = +1, Draw = 0, Loss = -1).
                      </li>
                      <li>
                        <strong>Ply:</strong> A single half-move by one player (1 full turn = 2 plies).
                      </li>
                      <li>
                        <strong>Backed-Up Minimax Value:</strong> Recursive utility assuming both MAX and MIN choose
                        optimally at every future ply.
                      </li>
                    </ul>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box" style={{ minWidth: 0, borderTop: '3px solid var(--warn)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--warn)' }}>
                      Stochastic Game Vocabulary
                    </div>
                    <ul style={{ margin: 0, paddingLeft: '1.15rem', fontSize: '0.81rem', color: 'var(--text-secondary)' }}>
                      <li>
                        <strong>Chance Node:</strong> A node controlled by nature (dice roll, card draw) with known
                        probabilities <MathFormula tex="P(r)" />.
                      </li>
                      <li>
                        <strong>Expectiminimax:</strong> Replaces deterministic leaves under chance nodes with{' '}
                        <MathFormula tex="\sum_r P(r)\,V(\text{child}_r)" />.
                      </li>
                      <li>
                        <strong>Branching Multiplier:</strong> Adding dice explodes nodes to{' '}
                        <MathFormula tex="O(b^m \cdot n_{\text{dice}}^m)" />!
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
                Keep the recursive definition of Minimax clean:
              </p>
              <MathFormula
                tex="V(s) = \begin{cases} U(s) & \text{if terminal}(s) \\ \max_{a \in A(s)} V(T(s,a)) & \text{if player}(s) = \text{MAX} \\ \min_{a \in A(s)} V(T(s,a)) & \text{if player}(s) = \text{MIN} \end{cases}"
                display
              />
              <p>
                Here <MathFormula tex="U(s)" /> is terminal utility and <MathFormula tex="T(s,a)" /> is the transition
                function. If <MathFormula tex="b" /> is branching factor and <MathFormula tex="m" /> is max depth,
                Minimax runs in <MathFormula tex="O(b^m)" /> time and <MathFormula tex="O(bm)" /> space (DFS!).
              </p>
            </>
          ),
        },
        {
          id: 'minimax-expectiminimax-diagram',
          title: 'Visualizing Minimax Backups vs. Expectiminimax Chance Nodes',
          subtitle: 'Comparing worst-case rational play against probability-weighted expectations.',
          tag: 'Tree Mechanics',
          takeaway: 'In deterministic Minimax, only rank order of leaf utilities matters; in Expectiminimax, non-linear transformations of utilities invert optimal moves!',
          visual: <MinimaxExpectiminimaxSvg />,
          notes: (
            <>
              <p>
                Trace both trees from bottom to top:
              </p>
              <ul>
                <li>
                  <strong>Left (Minimax):</strong> MAX chooses left because <MathFormula tex="\min(4,9) = 4 > \min(2,11) = 2" />
                  . Notice that 11 is tempting, yet a rational MIN player will force 2.
                </li>
                <li>
                  <strong>Right (Expectiminimax):</strong> Both chance outcomes occur with probability{' '}
                  <MathFormula tex="0.5" />, yielding <MathFormula tex="0.5(2)+0.5(8)=5.0" /> vs.{' '}
                  <MathFormula tex="0.5(1)+0.5(7)=4.0" />.
                </li>
              </ul>
              <Callout kind="pitfall" title="Utility Scaling Invariance Trap!">
                Deterministic Minimax is invariant to <em>any strictly monotonic</em> utility rescaling (e.g.,{' '}
                <MathFormula tex="U \mapsto U^3" />). Expectiminimax is ONLY invariant to{' '}
                <strong>positive affine transforms</strong> (<MathFormula tex="U \mapsto aU + b,\; a > 0" />)! Squaring
                utilities turns a risk-neutral agent into a reckless gambler!
              </Callout>
            </>
          ),
        },
        {
          id: 'expectiminimax-worked-example',
          title: 'Worked Hand Example: Expectiminimax & Utility Squaring Inversion',
          subtitle: 'Calculating how a non-linear utility scale flips an agent from safe play to risky play.',
          tag: 'Worked Example',
          takeaway: 'Because expectations average raw utilities, non-linear evaluation heuristics (like squaring material advantage) distort Expectiminimax decisions.',
          visual: (
            <Derivation
              title="Safe Deterministic Move (U=5) vs. Risky 50/50 Coin Flip (U=0 or U=9)"
              steps={[
                {
                  label: 'Linear Utility Scale U',
                  tex: 'V(\\text{Safe}) = 5.0, \\qquad V(\\text{Risky}) = 0.5(0) + 0.5(9) = 4.5 \\implies \\text{Choose } \\mathbf{Safe}',
                  note: 'Under true linear utility, 5.0 beats the gamble’s expected value 4.5.',
                },
                {
                  label: 'Positive Affine Rescaling (U\' = 2U + 10)',
                  tex: 'V\'(\\text{Safe}) = 20.0, \\qquad V\'(\\text{Risky}) = 0.5(10) + 0.5(28) = 19.0 \\implies \\text{Still } \\mathbf{Safe}!',
                  note: 'Positive affine transformations preserve exact expected-value ordering.',
                },
                {
                  label: 'Non-Linear Rescaling (U\'\' = U²)',
                  tex: 'V\'\'(\\text{Safe}) = 5^2 = 25, \\qquad V\'\'(\\text{Risky}) = 0.5(0^2) + 0.5(9^2) = 40.5 \\implies \\text{Flips to } \\mathbf{Risky}!',
                  note: 'Minimax would keep Safe (25 > 0), yet Expectiminimax flips its choice completely!',
                },
              ]}
            />
          ),
          notes: (
            <p>
              This is also why Alpha–Beta pruning struggles on Expectiminimax trees: unless utilities are strictly
              bounded in a known range like <MathFormula tex="[U_{\min}, U_{\max}]" />, you cannot bound a chance node’s
              average before inspecting almost all its children!
            </p>
          ),
        },
        {
          id: 'check-expectiminimax-invariance',
          title: 'Retrieval Check: Expectiminimax & Utility Transformations',
          subtitle: 'Verify which value transformations preserve Minimax vs. Expectiminimax decisions.',
          tag: 'Retrieval Check',
          visual: (
            <CheckQuestion
              scenario="An engineer builds an Expectiminimax AI for Backgammon and decides to pass leaf scores through f(x) = x³ to amplify huge leads."
              prompt="How does f(x) = x³ affect deterministic Minimax vs. stochastic Expectiminimax choices?"
              options={[
                {
                  id: 'a',
                  label: 'Leaves both Minimax and Expectiminimax unchanged because f(x) = x³ is strictly increasing',
                  detail: 'Monotonic functions preserve all expected values',
                },
                {
                  id: 'b',
                  label: 'Breaks deterministic Minimax because negative numbers cube negatively',
                  detail: 'Minimax fails on odd powers',
                },
                {
                  id: 'c',
                  label: 'Requires switching MAX and MIN nodes at odd depths',
                  detail: 'Cubing inverts zero-sum parity',
                },
                {
                  id: 'd',
                  label: 'Preserves deterministic Minimax choices (strictly monotonic), yet alters Expectiminimax choices because expectation is only invariant to positive affine maps a·x + b (a > 0)',
                  detail: 'Cubing makes large outlier dice outcomes disproportionately dominate the weighted average',
                },
              ]}
              correctId="d"
              explanation="Since f(x) = x³ is strictly increasing, max(f(a), f(b)) = f(max(a,b)) and min(f(a), f(b)) = f(min(a,b)), so pure Minimax is untouched. Expectiminimax computes linear weighted averages Σ pᵢ f(xᵢ) ≠ f(Σ pᵢ xᵢ), so non-affine transforms change optimal choices!"
            />
          ),
          notes: (
            <p>
              In modern neural game evaluators (like AlphaZero), predicting win probability <MathFormula tex="p \in [0,1]" />{' '}
              (or expected game score) naturally places utilities on a linear probability scale suited for expectation.
            </p>
          ),
        },
      ],
    },
    {
      id: 'alphabeta-pruning-move-ordering',
      number: '7.1.2',
      title: 'Alpha-Beta Pruning & Move-Ordering Bounds',
      depth: 'mechanism',
      summary:
        'Prune provably irrelevant subtrees without altering Minimax optimality, prove the O(bᵐ/²) best-case bound, and order moves with Iterative Deepening, MVV-LVA, Killers, and History.',
      prerequisites: ['Section 7.1.1 (Minimax)'],
      terms: ['alpha-beta pruning', 'alpha cutoff', 'beta cutoff', 'move ordering', 'MVV-LVA', 'killer heuristic', 'history heuristic'],
      slides: [
        {
          id: 'alphabeta-bounds-primer',
          title: 'Alpha–Beta Pruning: Exact Minimax Without Exploring Losers',
          subtitle: 'Tracking MAX’s guaranteed floor (α) and MIN’s guaranteed ceiling (β) to prune dead branches.',
          tag: 'Core Pruning Invariant',
          fragments: 2,
          takeaway:
            'Alpha–Beta always returns the exact same root value and best move as full Minimax while pruning any subtree where α ≥ β.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.65rem' }}>
              <div className="lab-grid-2">
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box" style={{ minWidth: 0, borderTop: '3px solid var(--accent)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--accent)' }}>
                      What α and β Mean
                    </div>
                    <ul style={{ margin: 0, paddingLeft: '1.15rem', fontSize: '0.81rem', color: 'var(--text-secondary)' }}>
                      <li>
                        <strong><MathFormula tex="\alpha" /> (MAX’s Floor):</strong> Best (highest) value guaranteed to
                        MAX along the current path back to root (starts at <MathFormula tex="-\infty" />).
                      </li>
                      <li>
                        <strong><MathFormula tex="\beta" /> (MIN’s Ceiling):</strong> Best (lowest) value guaranteed to
                        MIN along the current path back to root (starts at <MathFormula tex="+\infty" />).
                      </li>
                      <li>
                        <strong>Cutoff Condition (<MathFormula tex="\alpha \ge \beta" />):</strong> If MAX can already
                        guarantee at least <MathFormula tex="\alpha" /> elsewhere and MIN can force at most{' '}
                        <MathFormula tex="\beta \le \alpha" /> here, neither player will ever steer into the remaining
                        siblings!
                      </li>
                    </ul>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box" style={{ minWidth: 0, borderTop: '3px solid var(--ok)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--ok)' }}>
                      Why Move Ordering Controls Complexity
                    </div>
                    <ul style={{ margin: 0, paddingLeft: '1.15rem', fontSize: '0.81rem', color: 'var(--text-secondary)' }}>
                      <li>
                        <strong>Worst-case ordering:</strong> No cutoffs fire → visits all <MathFormula tex="O(b^m)" />{' '}
                        leaves (identical to Minimax).
                      </li>
                      <li>
                        <strong>Random ordering:</strong> Visits roughly <MathFormula tex="O(b^{3m/4})" /> leaves.
                      </li>
                      <li>
                        <strong>Perfect ordering:</strong> Visits only <MathFormula tex="O(b^{m/2})" /> leaves —{' '}
                        <strong>doubling reachable search depth</strong> in the exact same time budget!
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
                Think of <MathFormula tex="[\alpha, \beta]" /> as the narrowing window of scores that can still affect the
                root decision. Suppose MAX already found a move scoring <code>+6</code> (<MathFormula tex="\alpha = 6" />
                ). While exploring a second candidate move, MIN finds a refutation scoring <code>+4</code> (
                <MathFormula tex="\beta = 4" />). Can MAX’s second candidate ever beat <code>+6</code>? Impossible — MIN
                already holds <code>4</code> in hand! So we stop searching MAX’s other responses under that branch
                immediately.
              </p>
            </>
          ),
        },
        {
          id: 'alphabeta-code-walkthrough',
          title: 'Alpha–Beta Recursive Algorithm Walkthrough',
          subtitle: 'Notice that MAX only mutates alpha and MIN only mutates beta.',
          tag: 'Code Walkthrough',
          takeaway: 'Never mutate alpha/beta in place across sibling calls without restoring — pass them by value down the recursion.',
          visual: (
            <CodeWalkthrough
              title="Fail-Soft Alpha–Beta Search"
              filename="alphabeta.py"
              language="python"
              code={ALPHABETA_PYTHON_CODE}
              steps={[
                {
                  title: 'Horizon / Terminal Evaluation',
                  lines: [1, 2, 3],
                  tag: 'Base Case',
                  explanation:
                    'At depth 0 (or game over), return the static evaluation function (subject to Quiescence extension in Topic 7.2!).',
                },
                {
                  title: 'MAX Node & Beta-Cutoff',
                  lines: [5, 6, 7, 8, 9, 10, 11, 12],
                  tag: 'MAX',
                  explanation:
                    'Iterate moves in best-first order; raise MAX’s floor alpha. As soon as alpha >= beta, MIN above will never pick this node -> break!',
                },
                {
                  title: 'MIN Node & Alpha-Cutoff',
                  lines: [13, 14, 15, 16, 17, 18, 19, 20],
                  tag: 'MIN',
                  explanation:
                    'Lower MIN’s ceiling beta. As soon as alpha >= beta, MAX above already has a >= alpha line -> break!',
                },
              ]}
            />
          ),
          notes: (
            <p>
              Notice line 8 uses <code>value = max(value, ...)</code> rather than initializing <code>value = alpha</code>:
              returning <code>value</code> outside <MathFormula tex="[\alpha, \beta]" /> is called{' '}
              <strong>Fail-Soft Alpha–Beta</strong> (as opposed to Fail-Hard clamping to <MathFormula tex="\alpha/\beta" />
              ), which gives tighter transposition-table bounds!
            </p>
          ),
        },
        {
          id: 'alphabeta-bound-derivation-and-heuristics',
          title: 'Proving O(bᵐ/²) & Production Move-Ordering Heuristics',
          subtitle: 'Deriving the Knuth–Moore minimal tree bound and ordering moves cleanly without oracle knowledge.',
          tag: 'Complexity & Heuristics',
          takeaway: 'Under perfect move ordering, only the Principal Variation expands all b children; all cut-nodes expand just 1 child, giving ~2·b^(m/2) leaves.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.65rem' }}>
              <Derivation
                title="Knuth–Moore Minimal Tree Bound (Perfect Move Ordering)"
                steps={[
                  {
                    label: 'Alternating PV-Nodes vs. Cut-Nodes',
                    tex: '\\text{Type 1 (PV)}: \\text{ explores all } b \\text{ children} \\implies \\text{1st child is PV, remaining } b-1 \\text{ are Cut-nodes}',
                    note: 'The first child proves the optimal value; siblings only need 1 refutation move to fail.',
                  },
                  {
                    label: 'Cut-Nodes Need Only 1 Child!',
                    tex: '\\text{Type 2 (Cut)}: \\text{ refutes immediately on its 1st child (which becomes an All-node expanding } b \\text{ children)}',
                    note: 'Every two plies, the branching product is b × 1 = b instead of b × b = b²!',
                  },
                  {
                    label: 'Asymptotic Leaf Count',
                    tex: 'L_{\\min}(b, m) = b^{\\lceil m/2 \\rceil} + b^{\\lfloor m/2 \\rfloor} - 1 = \\Theta\\!\\left(b^{m/2}\\right)',
                    note: 'With b = 35 (Chess) and m = 8: 35⁸ ≈ 2.25×10¹² drops to 2×35⁴ ≈ 3.0×10⁶ leaves — a 750,000× speedup!',
                  },
                ]}
              />
              <div className="panel-box" style={{ fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                <div className="panel-box-title">How Real Engines Approximate Perfect Move Ordering</div>
                <strong>1. Iterative Deepening (ID):</strong> Search depth 1, 2, 3…; try last iteration’s best move (from
                Transposition Table) <em>first</em> at depth <MathFormula tex="d" />.{' '}
                <strong>2. MVV-LVA:</strong> Order captures by <em>Most Valuable Victim – Least Valuable Attacker</em>{' '}
                (Pawn takes Queen first!). <strong>3. Killer Heuristic:</strong> Remember 2 quiet moves that recently
                caused a <MathFormula tex="\beta" />-cutoff at the same ply. <strong>4. History Heuristic:</strong>{' '}
                Accumulate <MathFormula tex="2^{\text{depth}}" /> bonus for moves causing cutoffs across the search.
              </div>
            </div>
          ),
          notes: (
            <p>
              Iterative Deepening looks counter-intuitive at first (“aren’t we repeating depths <MathFormula tex="1 \dots d-1" />?”).
              With branching <MathFormula tex="b \ge 10" />, the final depth dominates previous depths geometrically (
              <MathFormula tex="1 + b^{-1} + b^{-2} \dots" />), and feeding depth <MathFormula tex="d-1" />’s Principal
              Variation first unlocks <MathFormula tex="O(b^{m/2})" /> pruning on depth <MathFormula tex="d" /> — making
              ID both an <em>anytime</em> clock manager and a massive speedup!
            </p>
          ),
        },
        {
          id: 'check-alphabeta-bound',
          title: 'Retrieval Check: Alpha–Beta Effective Branching Factor',
          subtitle: 'Calculate how much deeper Alpha–Beta searches with optimal move ordering.',
          tag: 'Retrieval Check',
          visual: (
            <CheckQuestion
              scenario="A game has branching factor b = 16. Under a strict 1-second time budget, plain Minimax evaluates 16⁴ = 65,536 leaves (reaching depth m = 4 plies)."
              prompt="Approximately how deep can Alpha–Beta search in the same ~65,536-leaf budget under optimal move ordering?"
              options={[
                {
                  id: 'a',
                  label: 'Depth 5 plies (adds 1 extra ply)',
                  detail: 'Halves constant overhead',
                },
                {
                  id: 'b',
                  label: 'Depth 8 plies (effectively squares the branching reduction to √16 = 4 per ply)',
                  detail: 'O(bᵐ/²) = 16⁸/² = 16⁴ = 65,536 leaves (plus the second half-bound ~2×)',
                },
                {
                  id: 'c',
                  label: 'Depth 16 plies (linear in branching factor)',
                  detail: 'Pruning reduces exponential search to polynomial',
                },
                {
                  id: 'd',
                  label: 'Depth 4 plies (same as Minimax, just faster per node)',
                  detail: 'Alpha–Beta does not change asymptotic depth',
                },
              ]}
              correctId="b"
              explanation="Optimal Alpha–Beta reduces leaf evaluations from Θ(bᵐ) to Θ(bᵐ/²), cutting the effective branching factor from b = 16 down to √b = 4! Thus in the same leaf budget where Minimax reaches depth 4 (16⁴), Alpha–Beta reaches ~depth 8 (16⁸/² = 16⁴)."
            />
          ),
          notes: (
            <p>
              In Chapter 7.2, we add the next two pillars of classic Chess/checkers engines: <strong>Zobrist Hashing
              + Transposition Tables</strong> and <strong>Quiescence Search</strong>!
            </p>
          ),
        },
      ],
    },
  ],
};
