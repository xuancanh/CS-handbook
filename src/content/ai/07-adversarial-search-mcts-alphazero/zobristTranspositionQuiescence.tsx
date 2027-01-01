import type { Topic } from '@/types/content';
import { Callout } from '@/components/Callout';
import { CheckQuestion, CodeWalkthrough, Fragment, MathFormula } from '@/primitives';

function ZobristTranspositionSvg() {
  return (
    <svg
      viewBox="0 0 820 220"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 820, margin: '0 auto' }}
      role="img"
      aria-label="O(1) incremental Zobrist XOR hashing and Transposition Table lookup with EXACT, LOWERBOUND, and UPPERBOUND flags"
    >
      <defs>
        <marker id="zbArr" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="5" markerHeight="5" orient="auto">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--accent)" />
        </marker>
      </defs>

      {/* Left: Zobrist XOR incremental update */}
      <rect x="14" y="12" width="382" height="196" rx="10" fill="var(--bg-elevated)" stroke="var(--accent-border)" strokeWidth="1.6" />
      <text x="32" y="34" fontSize="11.2" fontWeight="700" fill="var(--accent)">
        A. O(1) Incremental Zobrist Hashing (XOR Self-Inverse)
      </text>
      <text x="32" y="50" fontSize="9.1" fill="var(--text-muted)">
        Precompute random 64-bit keys Z[piece][sq], Z_turn, Z_castle[16], Z_ep[8]
      </text>

      <rect x="32" y="66" width="346" height="44" rx="6" fill="var(--accent-soft)" stroke="var(--accent-border)" />
      <text x="205" y="85" textAnchor="middle" fontSize="9.5" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--accent)">
        H = Z[wK][e1] ⊕ Z[wN][g1] ⊕ Z[bP][e7] ⊕ ...
      </text>
      <text x="205" y="101" textAnchor="middle" fontSize="8.4" fill="var(--text-secondary)">
        Order-independent! Reaching same board via 1.Nf3 or 1.e4 yields IDENTICAL H
      </text>

      <rect x="32" y="124" width="346" height="68" rx="6" fill="var(--ok-soft)" stroke="var(--ok)" />
      <text x="205" y="144" textAnchor="middle" fontSize="9.4" fontWeight="700" fill="var(--ok)">
        Move Update (Ng1 → f3) in 3 CPU XOR Instructions!
      </text>
      <text x="205" y="162" textAnchor="middle" fontSize="9.1" fontFamily="var(--font-mono)" fill="var(--text)">
        H&apos; = H ⊕ Z[wN][g1] ⊕ Z[wN][f3] ⊕ Z_turn
      </text>
      <text x="205" y="179" textAnchor="middle" fontSize="8.3" fill="var(--text-muted)">
        Because X ⊕ X = 0, XORing Z[wN][g1] removes old square cleanly!
      </text>

      <line x1="396" y1="110" x2="422" y2="110" stroke="var(--accent)" strokeWidth="1.8" markerEnd="url(#zbArr)" />

      {/* Right: Transposition Table Entry */}
      <rect x="424" y="12" width="382" height="196" rx="10" fill="var(--bg-elevated)" stroke="var(--purple-border)" strokeWidth="1.6" />
      <text x="442" y="34" fontSize="11.2" fontWeight="700" fill="var(--purple)">
        B. Transposition Table Slot: TT[H &amp; mask]
      </text>
      <text x="442" y="50" fontSize="9.1" fill="var(--text-muted)">
        Stores best move (ordering!) + bound flag (prevents false cutoffs!)
      </text>

      {[
        { y: 66, k: 'key64 (verification tag)', v: 'Detects index collision', tone: 'subtle' },
        { y: 98, k: 'depth (remaining plies)', v: 'Valid only if entry.depth ≥ req_depth', tone: 'accent' },
        { y: 130, k: 'best_move (16-bit)', v: 'Tried FIRST even if depth too shallow!', tone: 'ok' },
        { y: 162, k: 'score + flag', v: 'EXACT | LOWERBOUND (≥β) | UPPERBOUND (≤α)', tone: 'warn' },
      ].map((row) => (
        <g key={row.k}>
          <rect
            x="442"
            y={row.y}
            width="346"
            height="28"
            rx="5"
            fill={row.tone === 'subtle' ? 'var(--bg-subtle)' : `var(--${row.tone}-soft)`}
            stroke={row.tone === 'subtle' ? 'var(--border-strong)' : `var(--${row.tone})`}
          />
          <text x="454" y={row.y + 18} fontSize="8.9" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
            {row.k}
          </text>
          <text x="776" y={row.y + 18} textAnchor="end" fontSize="8.3" fill="var(--text-secondary)">
            {row.v}
          </text>
        </g>
      ))}
    </svg>
  );
}

const QUIESCENCE_PYTHON_CODE = `def quiescence(state, alpha, beta):
    # 1. Stand-Pat: Static eval if current side chooses NOT to capture
    stand_pat = evaluate(state)
    if stand_pat >= beta:
        return beta  # Already too good for opponent -> beta cutoff!
    if alpha < stand_pat:
        alpha = stand_pat

    # 2. Only expand tactical / noisy moves (captures, checks, promotions)
    for move in order_captures_mvv_lva(state):
        if stand_pat + max_gain(move) + DELTA_MARGIN < alpha:
            continue  # Delta pruning: capture can't possibly raise alpha!
        score = -quiescence(state.apply(move), -beta, -alpha)  # Negamax form
        if score >= beta:
            return beta
        if score > alpha:
            alpha = score
    return alpha`;

export const zobristTranspositionQuiescenceTopic: Topic = {
  id: 'zobrist-transposition-quiescence',
  number: '7.2',
  title: 'Zobrist Hashing, Transposition Tables & Quiescence Search',
  summary:
    'Turn game trees into transposition DAGs with O(1) Zobrist XOR hashing and bound-aware Transposition Tables, and defeat the Horizon Effect via Quiescence search.',
  status: 'ready',
  sections: [
    {
      id: 'zobrist-hashing-transposition-tables',
      number: '7.2.1',
      title: 'Zobrist Hashing & Transposition Tables',
      depth: 'internals',
      summary:
        'Eliminate redundant search across move transpositions using XOR-based Zobrist keys and EXACT/LOWERBOUND/UPPERBOUND cache flags.',
      prerequisites: ['Section 7.1.2 (Alpha–Beta pruning)'],
      terms: ['transposition table', 'Zobrist hashing', 'EXACT bound', 'LOWERBOUND', 'UPPERBOUND', 'hash collision'],
      slides: [
        {
          id: 'zobrist-motivation',
          title: 'Game Trees Are Actually Graphs: Exploiting Transpositions',
          subtitle: 'Different move orders reach identical positions — caching turns O(bᵐ) trees into DAGs.',
          tag: 'Engine Architecture',
          takeaway: 'Zobrist hashing updates a 64-bit board fingerprint in O(1) XOR operations per move, and Transposition Tables cache both bounds and best-move hints.',
          visual: <ZobristTranspositionSvg />,
          notes: (
            <>
              <p>
                In Chess, Checkers, or Go, <code>1.e4 c5 2.Nf3</code> and <code>1.Nf3 c5 2.e4</code> reach the{' '}
                <strong>exact same board state</strong>. Without a cache, Alpha–Beta explores that identical subtree
                thousands of times!
              </p>
              <p>
                <strong>Zobrist Hashing</strong> (Albert Zobrist, 1970) assigns a high-quality pseudo-random 64-bit
                integer <MathFormula tex="Z[p][sq]" /> to every (piece, square) pair (plus side-to-move, castling
                rights, en-passant). Because bitwise XOR (<MathFormula tex="\oplus" />) is associative, commutative, and
                self-inverse (<MathFormula tex="x \oplus x = 0" />), moving a piece updates the hash in 2–3 XORs rather
                than rescanning 64 squares!
              </p>
            </>
          ),
        },
        {
          id: 'tt-bound-flags-invariant',
          title: 'Why Transposition Tables Need EXACT / LOWERBOUND / UPPERBOUND Flags',
          subtitle: 'Caching a pruned score as an exact score causes catastrophic search bugs.',
          tag: 'Correctness Invariant',
          fragments: 2,
          takeaway:
            'If Alpha–Beta pruned a node (score ≥ β or score ≤ α), the returned score is only a bound — reusing it blindly as an exact value corrupts future windows!',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.65rem' }}>
              <div className="lab-grid-2">
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box" style={{ minWidth: 0, borderTop: '3px solid var(--ok)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--ok)' }}>
                      Three TT Bound Types (Negamax Convention)
                    </div>
                    <ul style={{ margin: 0, paddingLeft: '1.15rem', fontSize: '0.81rem', color: 'var(--text-secondary)' }}>
                      <li>
                        <strong><code>EXACT</code> (<MathFormula tex="\alpha_{\text{orig}} < v < \beta" />):</strong>{' '}
                        Full subtree searched with no cutoff — score <MathFormula tex="v" /> is exact!
                      </li>
                      <li>
                        <strong><code>LOWERBOUND</code> (<MathFormula tex="v \ge \beta" />, Fail-High):</strong> Node
                        triggered a <MathFormula tex="\beta" />-cutoff; true minimax value is <em>at least</em>{' '}
                        <MathFormula tex="v" />. Can only tighten <MathFormula tex="\alpha \leftarrow \max(\alpha, v)" />!
                      </li>
                      <li>
                        <strong><code>UPPERBOUND</code> (<MathFormula tex="v \le \alpha_{\text{orig}}" />, Fail-Low):</strong>{' '}
                        Every move failed below <MathFormula tex="\alpha_{\text{orig}}" />; true value is{' '}
                        <em>at most</em> <MathFormula tex="v" />. Can only tighten <MathFormula tex="\beta \leftarrow \min(\beta, v)" />!
                      </li>
                    </ul>
                  </div>
                </Fragment>

                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box" style={{ minWidth: 0, borderTop: '3px solid var(--warn)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--warn)' }}>
                      Collisions &amp; Replacement Policy
                    </div>
                    <ul style={{ margin: 0, paddingLeft: '1.15rem', fontSize: '0.81rem', color: 'var(--text-secondary)' }}>
                      <li>
                        <strong>Type-1 Collision:</strong> Two different boards map to the same table index{' '}
                        <code>H &amp; mask</code> → resolved by checking the stored full 64-bit key tag!
                      </li>
                      <li>
                        <strong>Type-2 Collision:</strong> Two boards share the exact same 64-bit hash (Birthday paradox
                        hits ~<MathFormula tex="2^{32}" /> ≈ 4 billion unique nodes) — always verify legality of{' '}
                        <code>best_move</code>!
                      </li>
                      <li>
                        <strong>Two-Bucket Replacement:</strong> Keep both a <em>depth-preferred</em> slot (saves deep
                        subtrees) and an <em>always-replace</em> slot (caches recent transpositions).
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
                Walk through a concrete bug if you forget bound flags: suppose node <MathFormula tex="X" /> is searched
                with window <MathFormula tex="[10, 20]" />, and its very first move scores <code>+25</code> (triggering
                a fail-high cutoff!). We do not know whether <MathFormula tex="X" />’s second move would score{' '}
                <code>+90</code>, so we only know <MathFormula tex="V(X) \ge 25" /> (<code>LOWERBOUND</code>).
              </p>
              <p>
                Later, we arrive at <MathFormula tex="X" /> via another move order with a wider window{' '}
                <MathFormula tex="[10, 50]" />. If we falsely treated <code>25</code> as <code>EXACT</code>, we would
                return <code>25</code> instead of discovering the <code>+90</code> move! Recording{' '}
                <code>LOWERBOUND</code> properly sets <MathFormula tex="\alpha = \max(10, 25) = 25" /> and re-searches
                <MathFormula tex="X" /> inside <MathFormula tex="[25, 50]" />.
              </p>
            </>
          ),
        },
        {
          id: 'check-zobrist-tt-bounds',
          title: 'Retrieval Check: Transposition Table Bound Flags',
          subtitle: 'Determine when a cached Alpha–Beta score causes an immediate cutoff vs. requiring a re-search.',
          tag: 'Retrieval Check',
          visual: (
            <CheckQuestion
              scenario="A Transposition Table lookup at depth 6 finds a matching 64-bit key with entry.depth = 7, score = +120, and flag = LOWERBOUND (meaning it failed high earlier when β was 120). The current search arrives at this same node with depth 6 and window [α = 50, β = 200]."
              prompt="What is the ONLY sound action the engine may take using this TT entry?"
              options={[
                {
                  id: 'a',
                  label: 'Immediately return +120 as the exact minimax value of this node',
                  detail: 'entry.depth >= current_depth guarantees exactness',
                },
                {
                  id: 'b',
                  label: 'Immediately prune with an alpha-cutoff returning α = 50',
                  detail: 'LOWERBOUND indicates a fail-low cutoff',
                },
                {
                  id: 'c',
                  label: 'Tighten α = max(50, 120) = 120 (and try entry.best_move first), then re-search within [120, 200] because true value might be between 120 and 200+',
                  detail: 'LOWERBOUND means V ≥ 120; since 120 < β (200), we cannot prune yet!',
                },
                {
                  id: 'd',
                  label: 'Discard the entry completely because entry.depth (7) does not equal current depth (6)',
                  detail: 'TT entries are valid only at identical depths',
                },
              ]}
              correctId="c"
              explanation="Because the cached flag is LOWERBOUND with score 120, we know the true minimax value satisfies V ≥ 120. Since 120 < β (200), it does NOT exceed β, so we cannot return β early. Instead, we safely raise α to 120 (narrowing the window to [120, 200]) and try entry.best_move first!"
            />
          ),
          notes: (
            <p>
              If the current window had <MathFormula tex="\beta \le 120" />, then <MathFormula tex="V \ge 120 \ge \beta" />{' '}
              would trigger an instant cutoff! Notice also that <code>entry.depth = 7 ≥ 6</code> is completely valid
              (deeper cached results are strictly stronger!).
            </p>
          ),
        },
      ],
    },
    {
      id: 'horizon-effect-quiescence-pruning',
      number: '7.2.2',
      title: 'The Horizon Effect, Quiescence Search & Search Extensions',
      depth: 'internals',
      summary:
        'Prevent blind tactical blunders at fixed search depths with Quiescence Search, Stand-Pat evaluation, Null-Move Pruning, and Late Move Reductions.',
      prerequisites: ['Section 7.1.2 (Alpha–Beta) & 7.2.1 (Transposition Tables)'],
      terms: ['horizon effect', 'quiescence search', 'stand-pat', 'delta pruning', 'null-move pruning', 'LMR'],
      slides: [
        {
          id: 'horizon-effect-problem',
          title: 'The Horizon Effect: Why Fixed-Depth Cutoffs Go Tactically Blind',
          subtitle: 'Stopping static evaluation mid-capture tricks Minimax into hallucinating free material.',
          tag: 'Failure Mode',
          fragments: 2,
          takeaway: 'Never evaluate a noisy tactical position statically at depth 0 — extend captures and checks via Quiescence Search until the board goes quiet.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.65rem' }}>
              <div className="lab-grid-2">
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box" style={{ minWidth: 0, borderTop: '3px solid var(--danger)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--danger)' }}>
                      Horizon Disaster (Depth = 6)
                    </div>
                    <p style={{ margin: 0, fontSize: '0.81rem', color: 'var(--text-secondary)' }}>
                      Suppose MAX’s Queen captures a guarded Pawn on ply 6 (the search horizon). Stopping right there
                      reads <code>+1.0 pawn</code>! The engine fails to see ply 7, where MIN’s Pawn immediately
                      recaptures the Queen (<code>-8.0</code>)! Worse: an engine may play pointless delaying checks
                      just to push an inevitable loss past ply 6 (the <strong>Horizon Effect</strong>).
                    </p>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box" style={{ minWidth: 0, borderTop: '3px solid var(--ok)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--ok)' }}>
                      Quiescence Search Solution
                    </div>
                    <p style={{ margin: 0, fontSize: '0.81rem', color: 'var(--text-secondary)' }}>
                      At <code>depth == 0</code>, enter <strong>Quiescence Search</strong>: allow the player to{' '}
                      <strong>Stand-Pat</strong> (accept static eval if happy) OR play only <em>tactical moves</em>{' '}
                      (captures, promotions, checks). Because captures remove pieces, the search tree naturally
                      terminates quickly in a <em>quiet</em> position!
                    </p>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                Every classical game engine learned this lesson the hard way: a shallow evaluation function is only
                accurate when neither player has hanging captures or forced tactical exchanges! Extending all moves
                would explode <MathFormula tex="b^m" />, whereas extending <em>only captures and checks</em> keeps the
                effective quiescence branching factor around 1.5–2.5.
              </p>
            </>
          ),
        },
        {
          id: 'quiescence-code-walkthrough',
          title: 'Quiescence Search & Modern Stockfish-Era Search Reductions',
          subtitle: 'Tracing Stand-Pat, Delta Pruning, Null-Move Pruning, and Late Move Reductions (LMR).',
          tag: 'Code & Internals',
          takeaway: 'Stand-pat lets a side refuse bad captures, while Null-Move Pruning and LMR aggressively prune/shrink quiet non-PV branches.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.65rem' }}>
              <CodeWalkthrough
                title="Quiescence Search with Stand-Pat & Delta Pruning"
                filename="quiescence.py"
                language="python"
                code={QUIESCENCE_PYTHON_CODE}
                steps={[
                  {
                    title: 'Stand-Pat Baseline',
                    lines: [1, 2, 3, 4, 5, 6, 7],
                    tag: 'Stand-Pat',
                    explanation:
                      'Because captures are optional (not forced!), the side to move can always keep the current static eval stand_pat. If stand_pat >= beta, stop immediately.',
                  },
                  {
                    title: 'Delta Pruning & Capture Recursion',
                    lines: [9, 10, 11, 12, 13, 14, 15, 16, 17, 18],
                    tag: 'Tactical Extension',
                    explanation:
                      'Expand captures in MVV-LVA order; skip hopeless captures where even capturing the target piece + margin cannot reach alpha (Delta Pruning).',
                  },
                ]}
              />
              <div className="panel-box" style={{ fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                <div className="panel-box-title">Beyond Pure Alpha–Beta: Selective Pruning in Stockfish-Era Engines</div>
                <strong>Null-Move Pruning (NMP):</strong> Give the opponent a free extra move (passing your turn) and
                search at reduced depth <MathFormula tex="d - 1 - R" />; if you <em>still</em> fail high above{' '}
                <MathFormula tex="\beta" />, your position is so dominant you can prune safely (disabled in{' '}
                <em>zugzwang</em> endgames!). <strong>Late Move Reductions (LMR):</strong> Moves ordered late (after
                TT-move, good captures, killers) rarely become best, so search them at reduced depth first and re-search
                at full depth only if they surprise <MathFormula tex="\alpha" />!
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                Observe the subtle assumption behind <strong>Stand-Pat</strong>: it assumes the current player is NOT in{' '}
                <em>zugzwang</em> (a position where every legal move worsens your score) and is not in check! When in
                check, passing is illegal — so Quiescence must generate all legal check evasions rather than standing
                pat.
              </p>
              <Callout kind="production" title="Aspiration Windows + PVS (Principal Variation Search)">
                In Iterative Deepening, instead of starting depth <MathFormula tex="d" /> with{' '}
                <MathFormula tex="[-\infty, +\infty]" />, engines use a narrow <strong>Aspiration Window</strong>{' '}
                <MathFormula tex="[v_{d-1} - \delta,\; v_{d-1} + \delta]" /> around the prior depth’s score, plus{' '}
                <strong>PVS</strong> (searching non-first moves with a zero-width null window{' '}
                <MathFormula tex="[-\alpha-1, -\alpha]" /> to prove they are worse in minimal nodes!).
              </Callout>
            </>
          ),
        },
        {
          id: 'check-quiescence-standpat',
          title: 'Retrieval Check: Quiescence Search & Horizon Effect',
          subtitle: 'Verify why Stand-Pat is required in Quiescence Search and when it must be disabled.',
          tag: 'Retrieval Check',
          visual: (
            <CheckQuestion
              scenario="A developer implements Quiescence Search by expanding all captures at depth 0, but forgets the Stand-Pat check — returning -∞ if no captures exist or only considering capture scores."
              prompt="What critical bug does omitting Stand-Pat introduce when a player is ahead by +5 pawns and faces only one losing capture (e.g., Queen takes defended Pawn)?"
              options={[
                {
                  id: 'a',
                  label: 'Without Stand-Pat, the engine is forced to pretend it MUST play the losing capture (thinking its +5 advantage is -8!) because quiet non-captures were excluded',
                  detail: 'Stand-Pat represents the baseline option of making any quiet move instead of capturing',
                },
                {
                  id: 'b',
                  label: 'Without Stand-Pat, Zobrist hash XOR keys fail to invert on undo_move()',
                  detail: 'Stand-Pat synchronizes Zobrist keys',
                },
                {
                  id: 'c',
                  label: 'Without Stand-Pat, Quiescence Search runs into an infinite loop of quiet pawn pushes',
                  detail: 'Stand-Pat caps recursion depth',
                },
                {
                  id: 'd',
                  label: 'Nothing breaks as long as MVV-LVA sorts captures from highest victim to lowest',
                  detail: 'Move ordering replaces Stand-Pat',
                },
              ]}
              correctId="a"
              explanation="Captures are optional in Chess and most board games! Because Quiescence Search only generates captures, failing to evaluate stand_pat forces the search to choose among ONLY captures — turning a winning +5 position with one bad capture into a hallucinated -8 disaster. (Stand-pat must, however, be skipped when in check!)"
            />
          ),
          notes: (
            <p>
              With Minimax, Alpha–Beta, Zobrist/TT, and Quiescence mastered, we now face games like <strong>Go</strong>{' '}
              (<MathFormula tex="b \approx 250" />) where hand-crafted evaluation functions fail and Alpha–Beta stalls at
              depth 4. That brings us to <strong>MCTS &amp; AlphaZero</strong> in Topic 7.3!
            </p>
          ),
        },
      ],
    },
  ],
};
