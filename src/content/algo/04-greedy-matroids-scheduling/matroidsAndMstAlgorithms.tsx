import type { Topic } from '@/types/content';
import { Callout } from '@/components/Callout';
import {
  CheckQuestion,
  CodeWalkthrough,
  Derivation,
  Fragment,
  MathFormula,
  MetricChart,
} from '@/primitives';
import { GreedyMatroidLab } from './labs/GreedyMatroidLab';

function MatroidVsNonMatroidSvg() {
  return (
    <svg
      viewBox="0 0 840 222"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 840, margin: '0 auto' }}
      role="img"
      aria-label="Comparison between Graphic Matroid spanning forests satisfying both hereditary and exchange axioms versus Graph Matchings failing the exchange axiom"
    >
      {/* Left: Graphic Matroid */}
      <rect x="12" y="10" width="396" height="202" rx="10" fill="var(--bg-elevated)" stroke="var(--ok)" strokeWidth="1.6" />
      <text x="28" y="32" fontSize="11.5" fontWeight="700" fill="var(--ok)">
        A. Graphic Matroid M(G) = (E, I_forest)
      </text>
      <text x="28" y="49" fontSize="10" fill="var(--text-muted)">
        Independent sets I = acyclic edge subsets (forests)
      </text>

      {/* Triangle + tail graph */}
      <circle cx="96" cy="96" r="14" fill="var(--bg-subtle)" stroke="var(--ok)" strokeWidth="1.8" />
      <text x="96" y="100" textAnchor="middle" fontSize="10.5" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">u</text>
      <circle cx="206" cy="78" r="14" fill="var(--bg-subtle)" stroke="var(--ok)" strokeWidth="1.8" />
      <text x="206" y="82" textAnchor="middle" fontSize="10.5" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">v</text>
      <circle cx="206" cy="134" r="14" fill="var(--bg-subtle)" stroke="var(--ok)" strokeWidth="1.8" />
      <text x="206" y="138" textAnchor="middle" fontSize="10.5" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">w</text>
      <circle cx="326" cy="106" r="14" fill="var(--bg-subtle)" stroke="var(--ok)" strokeWidth="1.8" />
      <text x="326" y="110" textAnchor="middle" fontSize="10.5" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">z</text>

      <line x1="110" y1="93" x2="192" y2="80" stroke="var(--ok)" strokeWidth="2.8" />
      <line x1="110" y1="101" x2="192" y2="131" stroke="var(--border-strong)" strokeWidth="1.6" strokeDasharray="4 3" />
      <line x1="206" y1="92" x2="206" y2="120" stroke="var(--accent)" strokeWidth="2.6" />
      <line x1="220" y1="81" x2="312" y2="103" stroke="var(--accent)" strokeWidth="2.6" />

      <rect x="28" y="162" width="364" height="38" rx="7" fill="var(--ok-soft)" stroke="var(--ok-border)" />
      <text x="210" y="185" textAnchor="middle" fontSize="10" fontWeight="600" fill="var(--ok)">
        |A| &lt; |B| ⇒ B spans more components ⇒ ∃ e ∈ B \ A extending A!
      </text>

      {/* Right: Non-Matroid (Graph Matching) */}
      <rect x="432" y="10" width="396" height="202" rx="10" fill="var(--bg-elevated)" stroke="var(--danger)" strokeWidth="1.6" />
      <text x="448" y="32" fontSize="11.5" fontWeight="700" fill="var(--danger)">
        B. Graph Matchings (Hereditary, NOT a Matroid!)
      </text>
      <text x="448" y="49" fontSize="10" fill="var(--text-muted)">
        Exchange fails on 4-vertex path v0—v1—v2—v3
      </text>

      {[
        { id: 'v0', x: 486 },
        { id: 'v1', x: 582 },
        { id: 'v2', x: 678 },
        { id: 'v3', x: 774 },
      ].map((v) => (
        <g key={v.id}>
          <circle cx={v.x} cy="108" r="14" fill="var(--bg-subtle)" stroke="var(--border-strong)" strokeWidth="1.8" />
          <text x={v.x} y="112" textAnchor="middle" fontSize="10.2" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
            {v.id}
          </text>
        </g>
      ))}

      <line x1="500" y1="108" x2="568" y2="108" stroke="var(--accent)" strokeWidth="2.8" />
      <line x1="596" y1="108" x2="664" y2="108" stroke="var(--danger)" strokeWidth="3.2" />
      <line x1="692" y1="108" x2="760" y2="108" stroke="var(--accent)" strokeWidth="2.8" />

      <rect x="504" y="68" width="60" height="18" rx="4" fill="var(--accent-soft)" stroke="var(--accent-border)" />
      <text x="534" y="80" textAnchor="middle" fontSize="9.4" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--accent)">e1 ∈ B</text>

      <rect x="600" y="68" width="60" height="18" rx="4" fill="var(--danger-soft)" stroke="var(--danger-border)" />
      <text x="630" y="80" textAnchor="middle" fontSize="9.4" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--danger)">e2 ∈ A</text>

      <rect x="696" y="68" width="60" height="18" rx="4" fill="var(--accent-soft)" stroke="var(--accent-border)" />
      <text x="726" y="80" textAnchor="middle" fontSize="9.4" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--accent)">e3 ∈ B</text>

      <rect x="448" y="162" width="364" height="38" rx="7" fill="var(--danger-soft)" stroke="var(--danger-border)" />
      <text x="630" y="185" textAnchor="middle" fontSize="10" fontWeight="600" fill="var(--danger)">
        |A|=1 &lt; |B|=2, yet A ∪ &#123;e1&#125; and A ∪ &#123;e3&#125; both collide!
      </text>
    </svg>
  );
}

function MstCutCycleSvg() {
  return (
    <svg
      viewBox="0 0 840 222"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 840, margin: '0 auto' }}
      role="img"
      aria-label="Cut Property showing the lightest edge crossing a vertex partition is safe for a Minimum Spanning Tree, and Cycle Property showing the heaviest edge on any cycle is excluded"
    >
      {/* Left: Cut Property */}
      <rect x="12" y="10" width="396" height="202" rx="10" fill="var(--bg-elevated)" stroke="var(--ok)" strokeWidth="1.6" />
      <text x="28" y="32" fontSize="11.5" fontWeight="700" fill="var(--ok)">
        A. Cut Property (Blue Rule) — Safe Inclusion
      </text>
      <text x="28" y="49" fontSize="10" fill="var(--text-muted)">
        Lightest edge crossing cut (S, V \ S) joins some MST
      </text>

      <rect x="34" y="64" width="134" height="90" rx="14" fill="var(--accent-soft)" stroke="var(--accent)" strokeDasharray="4 3" />
      <text x="101" y="82" textAnchor="middle" fontSize="10.2" fontWeight="700" fill="var(--accent)">Partition S</text>
      <circle cx="76" cy="112" r="13" fill="var(--bg-elevated)" stroke="var(--accent)" strokeWidth="1.8" />
      <text x="76" y="116" textAnchor="middle" fontSize="10" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">u</text>
      <circle cx="128" cy="134" r="13" fill="var(--bg-elevated)" stroke="var(--accent)" strokeWidth="1.8" />
      <text x="128" y="138" textAnchor="middle" fontSize="10" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">x</text>

      <rect x="252" y="64" width="134" height="90" rx="14" fill="var(--bg-subtle)" stroke="var(--border-strong)" strokeDasharray="4 3" />
      <text x="319" y="82" textAnchor="middle" fontSize="10.2" fontWeight="700" fill="var(--text-muted)">V \ S</text>
      <circle cx="294" cy="112" r="13" fill="var(--bg-elevated)" stroke="var(--border-strong)" strokeWidth="1.8" />
      <text x="294" y="116" textAnchor="middle" fontSize="10" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">v</text>
      <circle cx="344" cy="134" r="13" fill="var(--bg-elevated)" stroke="var(--border-strong)" strokeWidth="1.8" />
      <text x="344" y="138" textAnchor="middle" fontSize="10" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">y</text>

      <line x1="89" y1="112" x2="281" y2="112" stroke="var(--ok)" strokeWidth="3.2" />
      <rect x="172" y="84" width="76" height="20" rx="5" fill="var(--ok-soft)" stroke="var(--ok)" />
      <text x="210" y="98" textAnchor="middle" fontSize="9.6" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--ok)">
        e* (w = 2)
      </text>

      <line x1="141" y1="134" x2="331" y2="134" stroke="var(--border-strong)" strokeWidth="1.8" strokeDasharray="4 3" />
      <rect x="176" y="140" width="68" height="18" rx="4" fill="var(--bg-subtle)" stroke="var(--border)" />
      <text x="210" y="153" textAnchor="middle" fontSize="9.2" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        w = 7
      </text>

      <rect x="28" y="166" width="364" height="34" rx="7" fill="var(--ok-soft)" stroke="var(--ok-border)" />
      <text x="210" y="187" textAnchor="middle" fontSize="10" fontWeight="600" fill="var(--ok)">
        Exchange: swap any heavier cut-edge in T for e* without increasing weight
      </text>

      {/* Right: Cycle Property */}
      <rect x="432" y="10" width="396" height="202" rx="10" fill="var(--bg-elevated)" stroke="var(--danger)" strokeWidth="1.6" />
      <text x="448" y="32" fontSize="11.5" fontWeight="700" fill="var(--danger)">
        B. Cycle Property (Red Rule) — Safe Exclusion
      </text>
      <text x="448" y="49" fontSize="10" fill="var(--text-muted)">
        Strictly heaviest edge on any cycle C is never in any MST
      </text>

      <circle cx="520" cy="112" r="14" fill="var(--bg-subtle)" stroke="var(--accent)" strokeWidth="1.8" />
      <text x="520" y="116" textAnchor="middle" fontSize="10" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">a</text>
      <circle cx="630" cy="74" r="14" fill="var(--bg-subtle)" stroke="var(--accent)" strokeWidth="1.8" />
      <text x="630" y="78" textAnchor="middle" fontSize="10" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">b</text>
      <circle cx="740" cy="112" r="14" fill="var(--bg-subtle)" stroke="var(--accent)" strokeWidth="1.8" />
      <text x="740" y="116" textAnchor="middle" fontSize="10" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">c</text>

      <line x1="533" y1="107" x2="617" y2="79" stroke="var(--ok)" strokeWidth="2.4" />
      <line x1="643" y1="79" x2="727" y2="107" stroke="var(--ok)" strokeWidth="2.4" />
      <line x1="534" y1="114" x2="726" y2="114" stroke="var(--danger)" strokeWidth="3.2" strokeDasharray="6 3" />

      <rect x="538" y="66" width="46" height="18" rx="4" fill="var(--ok-soft)" stroke="var(--ok-border)" />
      <text x="561" y="79" textAnchor="middle" fontSize="9.4" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--ok)">w=3</text>
      <rect x="676" y="66" width="46" height="18" rx="4" fill="var(--ok-soft)" stroke="var(--ok-border)" />
      <text x="699" y="79" textAnchor="middle" fontSize="9.4" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--ok)">w=4</text>
      <rect x="582" y="124" width="96" height="20" rx="5" fill="var(--danger-soft)" stroke="var(--danger)" />
      <text x="630" y="138" textAnchor="middle" fontSize="9.6" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--danger)">e_max (w = 9)</text>

      <rect x="448" y="166" width="364" height="34" rx="7" fill="var(--danger-soft)" stroke="var(--danger-border)" />
      <text x="630" y="187" textAnchor="middle" fontSize="10" fontWeight="600" fill="var(--danger)">
        Removing e_max from T breaks T into cut (S, V \ S) bridged by w ≤ 4
      </text>
    </svg>
  );
}

const KRUSKAL_RUST = `struct Dsu { parent: Vec<usize>, rank: Vec<u8> }

impl Dsu {
    fn find(&mut self, mut x: usize) -> usize {
        while self.parent[x] != x {
            self.parent[x] = self.parent[self.parent[x]]; // path halving
            x = self.parent[x];
        }
        x
    }
    fn unite(&mut self, a: usize, b: usize) -> bool {
        let (mut ra, mut rb) = (self.find(a), self.find(b));
        if ra == rb { return false; }
        if self.rank[ra] < self.rank[rb] { std::mem::swap(&mut ra, &mut rb); }
        self.parent[rb] = ra;
        if self.rank[ra] == self.rank[rb] { self.rank[ra] += 1; }
        true
    }
}

fn kruskal_mst(n: usize, edges: &mut [(i64, usize, usize)]) -> i64 {
    edges.sort_unstable_by_key(|e| e.0); // O(E log E) = O(E log V)
    let mut dsu = Dsu { parent: (0..n).collect(), rank: vec![0; n] };
    let (mut weight, mut picked) = (0, 0);
    for &(w, u, v) in edges.iter() {
        if dsu.unite(u, v) {
            weight += w;
            picked += 1;
            if picked == n - 1 { break; }
        }
    }
    weight
}`;

export const matroidsAndMstAlgorithmsTopic: Topic = {
  id: 'matroids-and-mst-algorithms',
  number: '5.2',
  title: 'Matroid Theory & Minimum Spanning Tree (MST) Algorithms',
  summary:
    'Unify greedy exchange proofs under Matroid axioms (Rado–Edmonds), connect Cut/Cycle invariants to Graphic Matroids, and contrast Kruskal, Prim, and Borůvka parallel contractions.',
  status: 'ready',
  sections: [
    {
      id: 'matroid-axioms-rado-edmonds',
      number: '5.2.1',
      title: 'Matroid Axioms & the Rado–Edmonds Optimality Theorem',
      depth: 'mechanism',
      summary:
        'Define hereditary and exchange axioms on finite set systems M = (S, I) and prove why weight-sorted greedy is exact if and only if (S, I) forms a matroid.',
      prerequisites: ['Section 5.1.1 (Exchange Arguments)'],
      terms: [
        'Matroid',
        'Hereditary Property',
        'Exchange Property',
        'Matroid Basis',
        'Rado–Edmonds Theorem',
      ],
      slides: [
        {
          id: 'matroid-axioms-hereditary-exchange',
          title: 'Matroid Axioms: Ground Set, Hereditary & Exchange Properties',
          subtitle: 'Abstracting linear independence and spanning forests into an algebraic guarantee for greedy optimization',
          tag: 'Mechanism · Matroid Axioms',
          fragments: 2,
          takeaway:
            'A pair M = (S, I) is a matroid iff I is non-empty, downward-closed (hereditary), and satisfies the Exchange Property: any smaller independent set can grow from a larger one.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
              <MatroidVsNonMatroidSvg />
              <div className="lab-grid-2">
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box">
                    <div className="panel-box-title">1. Non-Empty &amp; Hereditary Axiom</div>
                    <MathFormula tex="\emptyset \in \mathcal{I}, \qquad B \in \mathcal{I} \land A \subseteq B \implies A \in \mathcal{I}" display />
                    <p style={{ margin: 0, fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                      Removing elements from a feasible set preserves feasibility (e.g., subgraphs of forests remain
                      acyclic; subsets of linearly independent vectors remain independent).
                    </p>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box">
                    <div className="panel-box-title">2. Augmentation (Exchange) Axiom</div>
                    <MathFormula tex="A, B \in \mathcal{I} \land |A| &lt; |B| \implies \exists\, x \in B \setminus A : A \cup \{x\} \in \mathcal{I}" display />
                    <p style={{ margin: 0, fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                      Forces every maximal independent set (<strong>basis</strong>) to share the exact same cardinality{' '}
                      <MathFormula tex="r(M)" />—ruling out dead-end local optima like greedy graph matchings.
                    </p>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                Introduced by Hassler Whitney (1935) to capture abstract linear dependence, classic matroids include{' '}
                <strong>Uniform Matroids</strong> (<MathFormula tex="|A| \le k" />), <strong>Linear Matroids</strong>{' '}
                (independent matrix columns), <strong>Graphic Matroids</strong> (forests), and{' '}
                <strong>Unit-Time Job Scheduling with Deadlines</strong> (transversal/matching matroid on time slots).
              </p>
              <Callout kind="research" title="Matroid Intersection & Weighted Matching">
                While a single matroid yields to greedy in <MathFormula tex="O(n \log n)" />, optimizing over the{' '}
                <em>intersection of two matroids</em> (such as bipartite matching or arborescences) requires augmenting
                paths (Edmonds 1970), and three matroids becomes NP-hard!
              </Callout>
            </>
          ),
          terms: ['Matroid', 'Hereditary Property', 'Exchange Property', 'Matroid Basis'],
          references: [
            {
              label: 'On the Abstract Properties of Linear Dependence',
              authors: 'Whitney, H.',
              venue: 'American Journal of Mathematics, 57(3), pp. 509–533',
              year: 1935,
            },
            {
              label: 'Matroid Theory (2nd ed.)',
              authors: 'Oxley, J.',
              venue: 'Oxford University Press',
              year: 2011,
            },
          ],
        },
        {
          id: 'rado-edmonds-theorem-proof',
          title: 'Rado–Edmonds Theorem: Greedy Is Exact Iff It Is a Matroid',
          subtitle: 'Proving both sufficiency and necessity of the Matroid Exchange Property for weighted subset maximization',
          tag: 'Mechanism · Rado–Edmonds Proof',
          fragments: 0,
          takeaway:
            'Under any non-negative weights w : S → ℝ≥0, sorting S descending and greedily adding independent elements finds a maximum-weight basis if and only if (S, I) is a matroid.',
          visual: (
            <Derivation
              title="Rado–Edmonds Sufficiency & Necessity Proof"
              revealAllByDefault={false}
              steps={[
                {
                  label: 'Greedy algorithm on weighted (S, I, w)',
                  tex: 'w(x_1) \\ge w(x_2) \\ge \\dots \\ge w(x_n) \\ge 0; \\quad A \\leftarrow A \\cup \\{x_i\\} \\text{ if } A \\cup \\{x_i\\} \\in \\mathcal{I}',
                  note: 'Sort ground elements descending; accept each element whenever independence is preserved.',
                },
                {
                  label: 'Sufficiency: Greedy prefix dominates any optimal basis B',
                  tex: '|A_k| = k, \\; |B| = r(M) \\implies \\exists\\, y_k \\in B \\setminus A_{k-1} \\text{ extending } A_{k-1} \\text{ with } w(g_k) \\ge w(y_k)',
                  note: 'Suppose greedy choices g_1..g_r fail to match some basis B at earliest index k where g_k has smaller weight than B\'s k-th heaviest element b_k. By Exchange on A_{k-1} and {b_1..b_k}, some b_j ∉ A_{k-1} extends A_{k-1} with w(b_j) ≥ w(b_k) > w(g_k), contradicting greedy!',
                },
                {
                  label: 'Necessity: Failing Exchange yields an adversarial weight trap',
                  tex: '|A| &lt; |B|, \\; \\forall\\, x \\in B \\setminus A : A \\cup \\{x\\} \\notin \\mathcal{I} \\implies w(a) = 1 + \\epsilon, \\; w(B \\setminus A) = 1',
                  note: 'Assign 1 + ε to every element in A, 1 to B \\ A, and 0 elsewhere. Greedy builds A (weight |A|(1 + ε)) and blocks all of B \\ A, losing to B (weight ≥ |A| + 1) for small ε > 0.',
                },
              ]}
            />
          ),
          notes: (
            <p>
              This characterization—proved independently by Rado (1957) and Edmonds (1971)—is one of the cleanest
              if-and-only-if theorems in combinatorial optimization: weighted greedy works for <em>every</em> weight
              function on <MathFormula tex="(S, \mathcal{I})" /> precisely when the Exchange Axiom holds.
            </p>
          ),
          terms: ['Rado–Edmonds Theorem'],
          references: [
            {
              label: 'Note on Independence Functions',
              authors: 'Rado, R.',
              venue: 'Proceedings of the London Mathematical Society, s3-7(1), pp. 300–320',
              year: 1957,
            },
            {
              label: 'Matroids and the Greedy Algorithm',
              authors: 'Edmonds, J.',
              venue: 'Mathematical Programming, 1(1), pp. 127–136',
              year: 1971,
            },
          ],
        },
        {
          id: 'greedy-check-matroid',
          title: 'Diagnostic Check: Matroid Exchange & Adversarial Weights',
          subtitle: 'Predict → Observe → Explain',
          tag: 'Retrieval Check · Section 5.2.1',
          fragments: 0,
          takeaway:
            'A hereditary set system fails weighted greedy whenever two independent sets A, B with |A| < |B| admit no x ∈ B \\ A keeping A ∪ {x} independent.',
          visual: (
            <CheckQuestion
              scenario="A hereditary family (S, I) models feasible Central Processing Unit (CPU) reservations: removing a task keeps a subset feasible, but you find sets A = {t2} and B = {t1, t3} where neither A ∪ {t1} nor A ∪ {t3} lies in I."
              prompt="What does the Rado–Edmonds Theorem conclude about sorting S by weight and picking greedily?"
              options={[
                {
                  id: 'a',
                  label: 'Greedy remains optimal whenever weights are distinct positive integers',
                  detail: 'Distinct weights break ties so hereditary closure suffices for optimality.',
                },
                {
                  id: 'b',
                  label: 'Greedy fails only on negative weights; positive weights stay optimal',
                  detail: 'The Exchange Axiom is only required when ground elements have zero weight.',
                },
                {
                  id: 'c',
                  label: 'Exchange fails, so adversarial positive weights force greedy below OPT',
                  detail: 'Setting w(t2) = 1.2 and w(t1) = w(t3) = 1.0 traps greedy at 1.2 vs. 2.0.',
                },
                {
                  id: 'd',
                  label: 'The system is still a Uniform Matroid because |A| and |B| differ by one',
                  detail: 'A size difference of 1 satisfies the Exchange Axiom up to rank 2.',
                },
              ]}
              correctId="c"
              explanation="Because (S, I) violates the Exchange Property between A = {t2} and B = {t1, t3}, Rado–Edmonds constructs an explicit positive-weight counterexample: give t2 weight 1 + ε (say 1.2), give t1 and t3 weight 1.0, and give all other elements 0. Greedy commits to t2 (total 1.2), blocking both t1 and t3, while B achieves 2.0."
            />
          ),
          notes: (
            <p>
              Note that we assumed Central Processing Unit (CPU) tasks here do not form a matroid; in contrast,{' '}
              <em>unit-duration</em> tasks with deadlines <MathFormula tex="d_i" /> DO form a transversal matroid (a set{' '}
              <MathFormula tex="A" /> is independent iff at most <MathFormula tex="t" /> tasks have deadlines{' '}
              <MathFormula tex="\le t" /> for every <MathFormula tex="t" />), so sorting by profit descending is exact!
            </p>
          ),
        },
      ],
    },
    {
      id: 'mst-cut-cycle-kruskal-prim',
      number: '5.2.2',
      title: 'Minimum Spanning Trees (MST): Cut/Cycle Invariants, Kruskal & Prim',
      depth: 'internals',
      summary:
        'Derive Cut and Cycle properties from Graphic Matroids, analyze Kruskal Union–Find vs. Prim heap cache behavior, and compare sparse vs. dense complexity.',
      prerequisites: [
        'Section 5.2.1 (Graphic Matroids)',
        'Chapter 2 (algo-01-amortized: Union–Find Disjoint-Set Union)',
      ],
      terms: [
        'Minimum Spanning Tree (MST)',
        'Cut Property',
        'Cycle Property',
        'Kruskal Algorithm',
        'Prim Algorithm',
      ],
      slides: [
        {
          id: 'mst-cut-cycle-invariants',
          title: 'Cut Property, Cycle Property & Graphic Matroid Duality',
          subtitle: 'The two local exchange invariants underlying every Minimum Spanning Tree (MST) algorithm',
          tag: 'Internals · MST Invariants',
          fragments: 2,
          takeaway:
            'Every Minimum Spanning Tree (MST) algorithm executes Tarjan’s Blue Rule (add lightest crossing edge of any cut) and Red Rule (discard strictly heaviest edge of any cycle).',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
              <MstCutCycleSvg />
              <div className="lab-grid-2">
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box">
                    <div className="panel-box-title">1. Cut Property (Blue Rule)</div>
                    <p style={{ margin: 0, fontSize: '0.82rem', color: 'var(--text-secondary)' }}>
                      For any cut <MathFormula tex="(S, V \setminus S)" /> with no MST edges already crossing it, a
                      lightest crossing edge <MathFormula tex="e^* = (u, v)" /> belongs to some MST: adding{' '}
                      <MathFormula tex="e^*" /> to any MST <MathFormula tex="T" /> forms a cycle containing another
                      cut-edge <MathFormula tex="e'" /> with <MathFormula tex="w(e^*) \le w(e')" />, so swapping saves
                      or preserves cost.
                    </p>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box">
                    <div className="panel-box-title">2. Cycle Property (Red Rule) &amp; Matroids</div>
                    <p style={{ margin: 0, fontSize: '0.82rem', color: 'var(--text-secondary)' }}>
                      On any cycle <MathFormula tex="C" />, a strictly heaviest edge <MathFormula tex="e_{\max}" />{' '}
                      cannot lie in any MST (removing it splits <MathFormula tex="T" /> across a cut bridged by a
                      lighter cycle edge). Minimizing weight on Graphic Matroid <MathFormula tex="M(G)" /> equates to
                      maximizing <MathFormula tex="W - w(e)" />!
                    </p>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                Notice an immediate corollary of the Cut and Cycle properties: if all edge weights in a connected graph{' '}
                <MathFormula tex="G" /> are <strong>distinct</strong>, the Minimum Spanning Tree (MST) is{' '}
                <em>unique</em>! Even when weights tie, every MST has identical sorted multiset of edge weights.
              </p>
              <Callout kind="invariant" title="Dual Matroid View (Reverse-Delete)">
                Deleting the heaviest edge that does not disconnect <MathFormula tex="G" /> is greedy on the{' '}
                <em>co-graphic (bond) matroid</em> <MathFormula tex="M^*(G)" />—the exact Red Rule!
              </Callout>
            </>
          ),
          terms: ['Minimum Spanning Tree (MST)', 'Cut Property', 'Cycle Property'],
          references: [
            {
              label: 'Data Structures and Network Algorithms (Ch. 6: Minimum Spanning Trees)',
              authors: 'Tarjan, R. E.',
              venue: 'SIAM CBMS-NSF Regional Conference Series in Applied Mathematics',
              year: 1983,
            },
          ],
        },
        {
          id: 'kruskal-vs-prim-internals',
          title: 'Kruskal vs. Prim: Disjoint-Set Union (DSU) vs. Heap Internals',
          subtitle: 'Comparing global edge sorting against cut-growing priority queues across sparse and dense graphs',
          tag: 'Internals · Implementations',
          fragments: 0,
          takeaway:
            'Kruskal sorts a contiguous edge array in O(E log V) with Disjoint-Set Union (DSU) α(V) merges, while Prim grows one component via O(E log V) binary heap, O(E + V log V) Fibonacci heap, or O(V²) array on dense graphs.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
              <CodeWalkthrough
                title="Kruskal's MST with Path-Halving Disjoint-Set Union (DSU)"
                filename="kruskal_dsu.rs"
                language="rust"
                code={KRUSKAL_RUST}
                steps={[
                  {
                    title: '1. Path-Halving DSU Find',
                    lines: [4, 5, 6, 7, 8, 9, 10],
                    explanation:
                      'Union-by-rank plus path compression/halving achieves O(α(V)) amortized find/unite (from Ch. 2), keeping connectivity checks practically constant-time.',
                    tag: 'DSU',
                  },
                  {
                    title: '2. Contiguous Edge Sort Bottleneck',
                    lines: [21, 22],
                    explanation:
                      'Sorting a flat slice of (weight, u, v) tuples takes O(E log E) = O(E log V) with sequential memory access—if edges are pre-sorted or radix-sortable, Kruskal drops to O(E α(V)).',
                    tag: 'Sort',
                  },
                  {
                    title: '3. Early Exit at V − 1 Edges',
                    lines: [25, 26, 27, 28, 29, 30],
                    explanation:
                      'Each accepted edge bridges two distinct components (Cut Property on u\'s component) and stops immediately once V − 1 tree edges are collected.',
                    tag: 'Cut Rule',
                  },
                ]}
              />
              <Callout kind="production" title="Prim's Heap Variants & Cache Trade-Offs">
                <strong>Binary-Heap Prim</strong> runs in <MathFormula tex="O(E \log V)" /> (using lazy deletion
                entries to avoid decrease-key pointer tracking). <strong>Fibonacci-Heap Prim</strong> (Fredman &amp;
                Tarjan 1987) hits <MathFormula tex="O(E + V \log V)" /> theoretically, while{' '}
                <strong>Array-Scan Prim</strong> runs in <MathFormula tex="O(V^2)" /> with zero heap overhead—beating
                Kruskal on dense <MathFormula tex="E = \Theta(V^2)" /> graphs.
              </Callout>
            </div>
          ),
          notes: (
            <p>
              In practice, Kruskal shines on sparse graphs (<MathFormula tex="E = O(V)" />) because sorting a flat edge
              vector exploits L1/L2 cache lines and hardware prefetching, whereas Prim jumps unpredictably across
              adjacency lists and binary-heap slots.
            </p>
          ),
          terms: ['Kruskal Algorithm', 'Prim Algorithm'],
          references: [
            {
              label: 'On the Shortest Spanning Subtree of a Graph and the Traveling Salesman Problem',
              authors: 'Kruskal, J. B.',
              venue: 'Proceedings of the American Mathematical Society, 7(1), pp. 48–50',
              year: 1956,
            },
            {
              label: 'Shortest Connection Networks and Some Generalizations',
              authors: 'Prim, R. C.',
              venue: 'Bell System Technical Journal, 36(6), pp. 1389–1401',
              year: 1957,
            },
            {
              label: 'Fibonacci Heaps and Their Uses in Improved Network Optimization Algorithms',
              authors: 'Fredman, M. L. & Tarjan, R. E.',
              venue: 'Journal of the ACM, 34(3), pp. 596–615',
              year: 1987,
            },
          ],
        },
      ],
    },
    {
      id: 'mst-boruvka-sota-and-lab',
      number: '5.2.3',
      title: 'Borůvka Parallel Contractions, Linear Bounds & Interactive Lab',
      depth: 'sota',
      summary:
        'Scale MST computation via Borůvka parallel component contractions, understand expected linear-time Karger–Klein–Tarjan MST, verify traces in the Step-0 POE Lab, and pass the final diagnostic check.',
      prerequisites: ['Section 5.2.2 (Cut/Cycle Properties, Kruskal & Prim)'],
      terms: [
        "Borůvka's Algorithm",
        'Karger–Klein–Tarjan Linear MST',
        'Parallel Contraction Round',
      ],
      slides: [
        {
          id: 'boruvka-parallel-and-sota',
          title: "Borůvka's Algorithm, Parallel Contractions & Linear-Time MST Bounds",
          subtitle: 'Halving active components every parallel round and reaching expected O(E + V) linear time',
          tag: 'SOTA · Parallel & Linear MST',
          fragments: 0,
          takeaway:
            'Borůvka contracts every component along its lightest outgoing edge simultaneously in ≤ ⌈log₂ V⌉ parallel rounds, powering Parallel Random Access Machine (PRAM) / Graphics Processing Unit (GPU) MST and Karger–Klein–Tarjan O(E + V) linear MST.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
              <MetricChart
                title="MST Complexity on Sparse (V=10⁵, E=4×10⁵) vs. Dense (V=4,000, E=8×10⁶) Graphs"
                defaultScale="log"
                footnote="Log₁₀ scale compares serial edge operations (Kruskal / Prim) against Borůvka parallel rounds and dense O(V²) Prim."
                items={[
                  {
                    label: 'Dense Graph: Kruskal O(E log V)',
                    sublabel: 'E=8×10⁶, log₂(4,000) ≈ 12',
                    value: 96000000,
                    displayValue: '9.6 × 10⁷ ops',
                    tone: 'danger',
                  },
                  {
                    label: 'Dense Graph: Array Prim O(V²)',
                    sublabel: 'No heap, 4,000² array scans',
                    value: 16000000,
                    displayValue: '1.6 × 10⁷ ops',
                    tone: 'ok',
                  },
                  {
                    label: 'Sparse Graph: Kruskal / Heap Prim',
                    sublabel: 'E=4×10⁵, log₂(10⁵) ≈ 17',
                    value: 6800000,
                    displayValue: '6.8 × 10⁶ ops',
                    tone: 'accent',
                  },
                  {
                    label: 'Karger–Klein–Tarjan Expected O(E + V)',
                    sublabel: '2 Borůvka rounds + random sample',
                    value: 800000,
                    displayValue: '~8.0 × 10⁵ ops',
                    tone: 'teal',
                  },
                  {
                    label: 'Borůvka Parallel Depth (PRAM / GPU)',
                    sublabel: 'V=10⁵ ⇒ ≤ ⌈log₂ V⌉ = 17 rounds',
                    value: 17,
                    displayValue: '17 parallel rounds',
                    tone: 'purple',
                  },
                ]}
              />
              <Callout kind="research" title="From Borůvka (1926) to Linear-Time & GPU MST">
                In each <strong>Borůvka round</strong>, every component simultaneously picks its minimum outgoing edge
                (consistent tie-breaking prevents cycles!). Since each surviving component merges with at least one
                neighbor, component count drops by <MathFormula tex="\ge 2\times" /> per round (<MathFormula tex="\le \lceil \log_2 V \rceil" />{' '}
                rounds). On Parallel Random Access Machine (PRAM) and Graphics Processing Unit (GPU) architectures, this
                avoids sequential priority-queue bottlenecks; paired with random edge sampling and Cycle-Property
                filtering, <strong>Karger–Klein–Tarjan (1995)</strong> achieves expected{' '}
                <MathFormula tex="O(E + V)" /> sequential MST!
              </Callout>
            </div>
          ),
          notes: (
            <p>
              Note why Borůvka needs consistent tie-breaking (e.g., lexicographic on edge ID) when weights are equal:
              without tie-breaking, three components in a unit-weight triangle could pick <MathFormula tex="A\to B" />,{' '}
              <MathFormula tex="B\to C" />, <MathFormula tex="C\to A" /> and form a cycle. With unique ID tie-breaking,
              directed picks form only stars/rooted trees with a single 2-cycle at the root!
            </p>
          ),
          terms: ["Borůvka's Algorithm", 'Karger–Klein–Tarjan Linear MST', 'Parallel Contraction Round'],
          references: [
            {
              label: 'O jistém problému minimálním (On a Certain Minimal Problem)',
              authors: 'Borůvka, O.',
              venue: 'Práce Moravské Přírodovědecké Společnosti, 3(3), pp. 37–58',
              year: 1926,
            },
            {
              label: 'A Randomized Linear-Time Algorithm to Find Minimum Spanning Trees',
              authors: 'Karger, D. R., Klein, P. N. & Tarjan, R. E.',
              venue: 'Journal of the ACM, 42(2), pp. 321–328',
              year: 1995,
            },
          ],
        },
        {
          id: 'greedy-matroid-interactive-lab',
          title: 'Interactive Lab: Greedy Exchange, Huffman, Matroids & MST',
          subtitle: 'Step-0 Predict–Observe–Explain (POE) across Interval Scheduling, Huffman Trees, Matroid Exchange, and Borůvka vs. Kruskal',
          tag: 'SOTA · Interactive Lab',
          fragments: 0,
          takeaway:
            'Every exact greedy algorithm relies on a structural invariant—Earliest Finish Time stays ahead, Huffman swaps lowest-frequency siblings, Matroids preserve exchange augmentation, and Borůvka contracts cuts in parallel.',
          visual: <GreedyMatroidLab />,
          notes: (
            <p>
              Start every preset at Step 0 and lock in a prediction before advancing to the trace and proof verdict. Use
              the rule/view toggles on Interval Scheduling and MST to compare failing vs. optimal strategies directly.
            </p>
          ),
        },
        {
          id: 'greedy-check-mst-boruvka',
          title: 'Diagnostic Check: Choosing Between Kruskal, Prim & Borůvka',
          subtitle: 'Predict → Observe → Explain',
          tag: 'Retrieval Check · Section 5.2.3',
          fragments: 0,
          takeaway:
            'Array-scan Prim runs in O(V²) for dense graphs, Kruskal runs in O(E log V) with flat-array cache locality on sparse graphs, and Borůvka shrinks components by ≥ 2× per parallel round.',
          visual: (
            <CheckQuestion
              scenario="You have a dense graph with V = 5,000 vertices and E = 12,000,000 edges in an adjacency matrix, plus a second workload requiring parallel Graphics Processing Unit (GPU) contraction rounds on a sparse road network."
              prompt="Which Minimum Spanning Tree (MST) algorithms best fit the dense matrix graph and the parallel GPU workload respectively?"
              options={[
                {
                  id: 'a',
                  label: 'Kruskal Disjoint-Set Union (DSU) for dense; Fibonacci-Heap Prim for GPU',
                  detail: 'Sorting 12M tuples fits in cache while Fibonacci heaps parallelize.',
                },
                {
                  id: 'b',
                  label: 'Binary-Heap Prim for dense; Kruskal Disjoint-Set Union (DSU) for GPU',
                  detail: 'Binary heaps scan O(V²) edges once while DSU contracts in O(1) rounds.',
                },
                {
                  id: 'c',
                  label: 'Borůvka rounds for dense matrix; Array-Scan Prim for parallel GPU',
                  detail: 'Array-Scan Prim runs in parallel across vertices in O(log V) steps.',
                },
                {
                  id: 'd',
                  label: 'Array-Scan Prim O(V²) for dense matrix; Borůvka for parallel GPU',
                  detail: 'Dense Prim avoids O(E log V) sorting; Borůvka halves components per round.',
                },
              ]}
              correctId="d"
              explanation="On a dense E = Θ(V²) graph, Array-Scan Prim visits all neighbors of each added vertex once without a heap in O(V²) total time—strictly beating Kruskal's O(E log E) sort of 12M edges. On parallel GPUs, Borůvka's simultaneous per-component minimum-edge selection contracts components by >= 2x per round in <= ceil(log2 V) phases."
            />
          ),
          notes: (
            <p>
              Note that in hybrid linear/practical MST engines, running just 2–3 Borůvka phases shrinks{' '}
              <MathFormula tex="V" /> by <MathFormula tex="4\times\text{--}8\times" /> before switching to Kruskal or
              Prim—cutting heap and DSU traffic drastically.
            </p>
          ),
        },
      ],
    },
  ],
};
