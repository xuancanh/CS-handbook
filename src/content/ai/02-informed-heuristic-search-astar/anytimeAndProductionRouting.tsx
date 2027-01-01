import type { Topic } from '@/types/content';
import { Callout } from '@/components/Callout';
import { CheckQuestion, Derivation, Fragment, MetricChart } from '@/primitives';

function TieBreakingGridSvg() {
  return (
    <svg
      viewBox="0 0 780 215"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 780, margin: '0 auto' }}
      role="img"
      aria-label="Comparison on a flat 2D grid between tie-breaking by small g (expands whole rectangle) versus tie-breaking by small h (shoots straight to goal)"
    >
      {/* Left: Bad tie break (prefer small g / FIFO) */}
      <rect x="16" y="14" width="356" height="186" rx="10" fill="var(--bg-subtle)" stroke="var(--danger-border)" strokeWidth="1.5" />
      <text x="194" y="36" textAnchor="middle" fontSize="11.5" fontWeight="700" fill="var(--danger)">
        1. Bad Tie-Break: Prefer Smaller g (Higher h)
      </text>
      <rect x="76" y="54" width="236" height="106" rx="4" fill="var(--danger-soft)" stroke="var(--danger)" strokeDasharray="4 3" />
      <text x="194" y="102" textAnchor="middle" fontSize="10" fontWeight="650" fill="var(--danger)">
        All cells inside rectangle share f = C*!
      </text>
      <text x="194" y="118" textAnchor="middle" fontSize="9.2" fill="var(--text-secondary)">
        Expands O(Δx · Δy) tied states!
      </text>
      <circle cx="88" cy="148" r="9" fill="var(--accent)" />
      <text x="88" y="151" textAnchor="middle" fontSize="8.5" fontWeight="700" fill="#ffffff">S</text>
      <circle cx="300" cy="66" r="9" fill="var(--ok)" />
      <text x="300" y="69" textAnchor="middle" fontSize="8.5" fontWeight="700" fill="#ffffff">G</text>
      <text x="194" y="182" textAnchor="middle" fontSize="9.2" fill="var(--text-muted)">
        Slow on open grids / flat corridors
      </text>

      {/* Right: Good tie break (prefer smaller h / larger g) */}
      <rect x="408" y="14" width="356" height="186" rx="10" fill="var(--bg-subtle)" stroke="var(--ok-border)" strokeWidth="1.5" />
      <text x="586" y="36" textAnchor="middle" fontSize="11.5" fontWeight="700" fill="var(--ok)">
        2. Good Tie-Break: Prefer Smaller h (Larger g)
      </text>
      <path d="M 480 148 L 692 148 L 692 66" fill="none" stroke="var(--ok)" strokeWidth="4" strokeLinecap="round" />
      <circle cx="480" cy="148" r="9" fill="var(--accent)" />
      <text x="480" y="151" textAnchor="middle" fontSize="8.5" fontWeight="700" fill="#ffffff">S</text>
      <circle cx="692" cy="66" r="9" fill="var(--ok)" />
      <text x="692" y="69" textAnchor="middle" fontSize="8.5" fontWeight="700" fill="#ffffff">G</text>
      <text x="586" y="102" textAnchor="middle" fontSize="10" fontWeight="650" fill="var(--ok)">
        Dives straight down the f = C* tie-chain!
      </text>
      <text x="586" y="182" textAnchor="middle" fontSize="9.2" fill="var(--text-muted)">
        Expands only O(Δx + Δy) nodes (100× faster!)
      </text>
    </svg>
  );
}

export const anytimeAndProductionRoutingTopic: Topic = {
  id: 'anytime-and-production-routing',
  number: '2.3',
  title: 'Anytime Weighted A*, Tie-Breaking & Routing Latency Budgets',
  summary:
    'Trade bounded suboptimality for orders-of-magnitude speedups with Weighted A* and ARA*, break grid f-ties cleanly, and meet production SLA latency budgets.',
  status: 'ready',
  sections: [
    {
      id: 'weighted-astar-and-ara',
      number: '2.3.1',
      title: 'Weighted A*, ARA*, Tie-Breaking & Production Routing',
      depth: 'sota',
      summary:
        'Prove Weighted A*’s w-suboptimality guarantee, tighten solutions incrementally via ARA* under an anytime SLA, and combine neural/hierarchical priors in production.',
      terms: ['weighted A*', 'bounded suboptimality', 'ARA*', 'anytime search', 'tie-breaking', 'contraction hierarchies'],
      slides: [
        {
          id: 'weighted-astar-bound-proof',
          title: 'Weighted A*: Trading Bounded Suboptimality for Speed',
          subtitle: 'Inflate h(n) by w >= 1 to cut expansions 10–100x while proving cost <= w · C*.',
          tag: 'Formal Bound',
          takeaway: 'With admissible h and w >= 1, Weighted A* (f_w = g + w·h) terminates with a solution costing at most w · C*.',
          visual: (
            <Derivation
              title="Proof of Weighted A* w-Suboptimality (Pohl, 1970)"
              revealAllByDefault={false}
              steps={[
                {
                  label: 'Inflated Evaluation Function',
                  tex: 'f_w(n) = g(n) + w \\cdot h(n), \\quad w \\ge 1',
                  note: 'Here g(n) is exact cost from start, h(n) <= h*(n) is admissible, and w is an inflation multiplier (e.g., w = 1.5).',
                },
                {
                  label: 'Suppose Goal G_2 Is Popped Before Optimal Ancestor n on P*',
                  tex: 'g(G_2) = f_w(G_2) \\le f_w(n) = g^*(n) + w \\cdot h(n)',
                  note: 'Because G_2 is a goal, h(G_2)=0. And some ancestor n on the optimal path P* sits in Open (if closed-set re-opening is enabled or h is consistent).',
                },
                {
                  label: 'Apply Admissibility and w >= 1',
                  tex: 'g^*(n) + w \\cdot h(n) \\le w \\cdot g^*(n) + w \\cdot h^*(n) = w \\cdot (g^*(n) + h^*(n)) = w \\cdot C^*',
                  note: 'Since g*(n) >= 0 and w >= 1, replacing g*(n) with w·g*(n) only increases the right-hand side; admissibility gives h(n) <= h*(n).',
                },
                {
                  label: 'Bounded Suboptimality Guarantee',
                  tex: '\\text{Cost}(G_2) \\le w \\cdot C^*',
                  note: 'Setting w = 1.25 guarantees the returned route is NEVER more than 25% worse than optimal, often expanding 10–50x fewer nodes!',
                },
              ]}
            />
          ),
          notes: (
            <p>
              Think of <span className="mono">w</span> as a smooth dial between optimal <span className="mono">A*</span>{' '}
              (<span className="mono">w = 1</span>) and Greedy Best-First (<span className="mono">w → ∞</span>). Unlike
              unbounded Greedy search, Weighted <span className="mono">A*</span> gives you a hard mathematical SLA
              guarantee: at <span className="mono">w = 1.2</span>, your path can never blow up by 5×!
            </p>
          ),
          references: [
            {
              label: 'Heuristic Search Viewed as Path Finding in a Graph',
              authors: 'Ira Pohl',
              venue: 'Artificial Intelligence',
              year: 1970,
              note: 'Defined Weighted A* and proved the w·C* suboptimality bound.',
            },
          ],
        },
        {
          id: 'ara-star-and-tie-breaking',
          title: 'Anytime Repairing A* (ARA*) & Grid Tie-Breaking',
          subtitle: 'Start fast with high w, refine downward until the latency deadline hits—and break equal-f ties properly.',
          tag: 'Anytime & Tie-Break',
          fragments: 2,
          takeaway: 'ARA* reuses Open/Closed across decreasing w phases to emit improving bounded solutions anytime; breaking equal-f ties toward smaller h collapses 2D grid plateaus.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
              <TieBreakingGridSvg />

              <div className="lab-grid-2">
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box" style={{ height: '100%' }}>
                    <div className="panel-box-title" style={{ color: 'var(--accent)' }}>
                      Anytime Repairing A* (ARA*, Likhachev 2003)
                    </div>
                    <ul style={{ margin: 0, paddingLeft: '1.1rem', fontSize: '0.79rem', color: 'var(--text-secondary)', lineHeight: 1.56 }}>
                      <li>Run Weighted <span className="mono">A*</span> with <span className="mono">w = 2.5</span> → fast initial path in milliseconds!</li>
                      <li>While wall-clock budget remains: decrement <span className="mono">w ← w − Δw</span> (e.g. <span className="mono">2.5 → 1.8 → 1.2 → 1.0</span>).</li>
                      <li><strong>Key Trick:</strong> Re-use previous <span className="mono">g</span>-values and an <span className="mono">INCONS</span> list instead of restarting from scratch—re-expanding only states whose <span className="mono">g</span> improved!</li>
                    </ul>
                  </div>
                </Fragment>

                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box" style={{ height: '100%', borderTop: '3px solid var(--ok)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--ok)' }}>
                      Why Tie-Breaking Matters on Grids
                    </div>
                    <p style={{ margin: 0, fontSize: '0.79rem', color: 'var(--text-secondary)', lineHeight: 1.56 }}>
                      On an open 2D grid with Manhattan <span className="mono">h</span>, every cell inside the
                      bounding rectangle from <span className="mono">S</span> to <span className="mono">G</span> has
                      identical <span className="mono">f = g + h = C*</span>! Order heap keys as{' '}
                      <span className="mono">(f, h, node_id)</span> (smallest <span className="mono">h</span> = largest{' '}
                      <span className="mono">g</span>) so <span className="mono">A*</span> plunges directly to{' '}
                      <span className="mono">G</span>.
                    </p>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                Two quick notes engineers love in production:
              </p>
              <ul>
                <li>
                  <strong>Inconsistent Closed-Set Rule for Weighted <span className="mono">A*</span>:</strong> When{' '}
                  <span className="mono">w &gt; 1</span>, even if <span className="mono">h</span> is consistent,{' '}
                  <span className="mono">w · h</span> is <em>not</em> consistent (<span className="mono">w·h(u) ≤ c(u,v) + w·h(v)</span>{' '}
                  can fail!). Surprisingly, Pohl&rsquo;s <span className="mono">w·C*</span> bound STILL holds even without
                  re-opening closed states if <span className="mono">h</span> itself is consistent! <span className="mono">ARA*</span>{' '}
                  keeps an <span className="mono">INCONS</span> list so improved states get repaired neatly on the next
                  tightening pass.
                </li>
                <li>
                  <strong>Grid Tie-Breaking (<span className="mono">(f, -g)</span>):</strong> Breaking ties in favor of{' '}
                  <em>higher</em> <span className="mono">g</span> (equivalently lower <span className="mono">h</span>)
                  cuts expansions on open <span className="mono">100 × 100</span> maps from ~10,000 nodes down to ~200
                  nodes without changing optimality!
                </li>
              </ul>
            </>
          ),
        },
        {
          id: 'routing-latency-sota-triage',
          title: 'Routing Latency Budgets & 2024–2026 Neuro-Heuristic Search',
          subtitle: 'How real mapping engines hit < 5 ms SLAs and how modern neural heuristics guide search safely.',
          tag: 'Production & SOTA',
          fragments: 2,
          takeaway: 'Maps servers hit sub-5ms SLAs via Contraction Hierarchies / ALT preprocessing; 2024–2026 neuro-heuristic planners pair fast neural value heads with Focal/ARA* safety wrappers.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
              <MetricChart
                title="Typical Continental Road-Graph Query Latency (Millions of Nodes)"
                defaultScale="log"
                items={[
                  {
                    label: 'Plain Dijkstra / UCS',
                    sublabel: 'Blind expansion across entire continent',
                    value: 2500,
                    displayValue: '~2,500 ms',
                    tone: 'danger',
                  },
                  {
                    label: 'A* + Euclidean Heuristic',
                    sublabel: 'Loose road-to-air bound on dense highways',
                    value: 650,
                    displayValue: '~650 ms',
                    tone: 'warn',
                  },
                  {
                    label: 'Bidirectional ALT (16 Landmarks)',
                    sublabel: 'Triangle-inequality heuristic + dynamic weights',
                    value: 28,
                    displayValue: '~28 ms',
                    tone: 'accent',
                  },
                  {
                    label: 'Contraction Hierarchies (CH) + A*',
                    sublabel: 'Precomputed highway shortcuts (OSRM / Valhalla)',
                    value: 1.5,
                    displayValue: '~1.5 ms',
                    tone: 'ok',
                  },
                ]}
              />

              <div className="lab-grid-2">
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box" style={{ height: '100%' }}>
                    <div className="panel-box-title" style={{ color: 'var(--purple)' }}>
                      2024–2026 SOTA: Neuro-Heuristic &amp; Focal Search
                    </div>
                    <p style={{ margin: 0, fontSize: '0.79rem', color: 'var(--text-secondary)', lineHeight: 1.56 }}>
                      <strong>Learned Heuristics (<span className="mono">h_θ</span>):</strong> GNNs/Transformers predict
                      cost-to-go in puzzles, robotics, or EDA chip routing, but <span className="mono">h_θ</span> is
                      inadmissible! Modern systems wrap <span className="mono">h_θ</span> inside{' '}
                      <strong>Focal Search</strong>: maintain a standard admissible <span className="mono">f = g + h_adm</span>{' '}
                      anchor <span className="mono">f_min</span>, and expand whichever node in{' '}
                      <span className="mono">f ≤ w·f_min</span> minimizes the learned <span className="mono">h_θ</span>—preserving
                      strict <span className="mono">w·C*</span> optimality!
                    </p>
                  </div>
                </Fragment>

                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box" style={{ height: '100%', borderTop: '3px solid var(--accent)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--accent)' }}>
                      Staff Triage: SLA Latency Budget Spikes
                    </div>
                    <ul style={{ margin: 0, paddingLeft: '1.1rem', fontSize: '0.79rem', color: 'var(--text-secondary)', lineHeight: 1.56 }}>
                      <li><strong>Live traffic invalidates CH shortcuts:</strong> Use Customizable Contraction Hierarchies (CCH) or ALT (landmarks remain valid whenever edge weights only <em>increase</em>!).</li>
                      <li><strong>Neural <span className="mono">h_θ</span> GPU call slower than CPU:</strong> Batch leaf evaluations or distill into a tiny MLP/table—never pay 2 ms RPC per node!</li>
                    </ul>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <Callout kind="research" title="Why Focal Search Beats Raw Neural Greedy Search">
              Directly plugging an inadmissible neural network <span className="mono">h_θ</span> into{' '}
              <span className="mono">f = g + h_θ</span> destroys optimality guarantees. <strong>Focal Search</strong>{' '}
              separates <em>admissibility accounting</em> (<span className="mono">f_adm ≤ w · f_min</span>) from{' '}
              <em>expansion ordering</em> (<span className="mono">h_θ</span>), letting learned models guide search
              aggressively inside a mathematically certified suboptimality envelope.
            </Callout>
          ),
        },
        {
          id: 'check-anytime-and-routing',
          title: 'Retrieval Check: Anytime Guarantees & Learned Heuristics',
          subtitle: 'Pick the architecture that guarantees bounded path cost under a hard 15 ms SLA with an inadmissible ML model.',
          tag: 'Retrieval Check',
          visual: (
            <CheckQuestion
              scenario="A warehouse fleet router must return paths within a hard 15 ms SLA and guarantee total path cost never exceeds 1.25x optimal (C*). A team trains a neural network h_theta(n) that predicts remaining distance accurately 95% of the time, but occasionally overestimates true remaining cost by 40%."
              prompt="How should the team deploy h_theta(n) while strictly enforcing BOTH the 15 ms deadline and the 1.25x cost bound?"
              options={[
                {
                  id: 'a',
                  label: 'Plug h_theta directly into standard A* with w = 1.0, because 95% accuracy makes A* 1.25x-bounded on average',
                  detail: 'A single 40% overestimate can cause > 1.25x suboptimality; no anytime fallback exists',
                },
                {
                  id: 'b',
                  label: 'Run plain IDA* with h_theta; iterative deepening automatically corrects overestimates',
                  detail: 'IDA* with an inadmissible heuristic still returns suboptimal paths and can thrash',
                },
                {
                  id: 'c',
                  label: 'Keep an admissible baseline h_adm (e.g., Manhattan/ALT) to anchor Focal Search / ARA* with w = 1.25 (or start at higher w and tighten toward 1.25 within 15 ms), using h_theta only to order candidates inside the w·f_min focal window',
                  detail: 'Admissible anchoring enforces the 1.25x worst-case bound while h_theta accelerates search',
                },
                {
                  id: 'd',
                  label: 'Break ties toward smaller g(n) in BFS so the router never misses the deadline',
                  detail: 'BFS ignores edge costs and still explodes O(b^d)',
                },
              ]}
              correctId="c"
              explanation="Because h_theta can overestimate by 40%, using it directly in f = g + h_theta voids all suboptimality guarantees. Anchoring Focal Search (or ARA*) with an admissible lower bound h_adm guarantees cost <= w * C* (1.25 * C*) while letting the fast neural estimate h_theta steer expansion order inside the certified w*f_min focal list."
            />
          ),
          terms: ['focal search', 'weighted A*', 'ARA*', 'bounded suboptimality', 'neural heuristic'],
          notes: (
            <p>
              With informed graph search complete, Chapter 3 shifts to problems where the <em>path itself doesn&rsquo;t
              matter</em>—only the final state configuration matters—opening up local search and black-box optimization!
            </p>
          ),
        },
      ],
    },
  ],
};
