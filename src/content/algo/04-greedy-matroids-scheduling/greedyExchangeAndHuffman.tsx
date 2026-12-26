import type { Topic } from '@/types/content';
import { Callout } from '@/components/Callout';
import {
  CheckQuestion,
  CodeWalkthrough,
  Derivation,
  Fragment,
  MathFormula,
} from '@/primitives';

function GreedyVsDpSvg() {
  return (
    <svg
      viewBox="0 0 840 218"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 840, margin: '0 auto' }}
      role="img"
      aria-label="Comparison of Dynamic Programming exploring a Directed Acyclic Graph of subproblems versus a Greedy algorithm committing along a single irrevocable path"
    >
      <defs>
        <marker id="algo4-dp-arr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--accent)" />
        </marker>
        <marker id="algo4-gr-arr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--ok)" />
        </marker>
      </defs>

      {/* Left: Dynamic Programming */}
      <rect x="12" y="10" width="396" height="198" rx="10" fill="var(--bg-elevated)" stroke="var(--accent)" strokeWidth="1.6" />
      <text x="28" y="32" fontSize="11.6" fontWeight="700" fill="var(--accent)">
        A. Dynamic Programming (DP) — All Subproblems
      </text>
      <text x="28" y="49" fontSize="10" fill="var(--text-muted)">
        Evaluates every transition in a Directed Acyclic Graph (DAG)
      </text>

      <rect x="148" y="64" width="124" height="28" rx="6" fill="var(--accent-soft)" stroke="var(--accent)" strokeWidth="1.5" />
      <text x="210" y="82" textAnchor="middle" fontSize="10.6" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
        State S₀
      </text>

      <line x1="184" y1="92" x2="112" y2="116" stroke="var(--accent)" strokeWidth="1.6" markerEnd="url(#algo4-dp-arr)" />
      <line x1="210" y1="92" x2="210" y2="116" stroke="var(--accent)" strokeWidth="1.6" markerEnd="url(#algo4-dp-arr)" />
      <line x1="236" y1="92" x2="308" y2="116" stroke="var(--accent)" strokeWidth="1.6" markerEnd="url(#algo4-dp-arr)" />

      <rect x="38" y="120" width="104" height="28" rx="6" fill="var(--bg-subtle)" stroke="var(--border-strong)" />
      <text x="90" y="138" textAnchor="middle" fontSize="10" fontFamily="var(--font-mono)" fill="var(--text)">
        Choice c₁
      </text>
      <rect x="158" y="120" width="104" height="28" rx="6" fill="var(--bg-subtle)" stroke="var(--border-strong)" />
      <text x="210" y="138" textAnchor="middle" fontSize="10" fontFamily="var(--font-mono)" fill="var(--text)">
        Choice c₂
      </text>
      <rect x="278" y="120" width="104" height="28" rx="6" fill="var(--bg-subtle)" stroke="var(--border-strong)" />
      <text x="330" y="138" textAnchor="middle" fontSize="10" fontFamily="var(--font-mono)" fill="var(--text)">
        Choice c₃
      </text>

      <rect x="28" y="162" width="364" height="34" rx="7" fill="var(--accent-soft)" stroke="var(--accent-border)" />
      <text x="210" y="183" textAnchor="middle" fontSize="10" fontWeight="600" fill="var(--accent)">
        Bottom-up decision: waits for subproblem solutions before picking
      </text>

      {/* Right: Greedy Paradigm */}
      <rect x="432" y="10" width="396" height="198" rx="10" fill="var(--bg-elevated)" stroke="var(--ok)" strokeWidth="1.6" />
      <text x="448" y="32" fontSize="11.6" fontWeight="700" fill="var(--ok)">
        B. Greedy Paradigm — Irrevocable Local Commit
      </text>
      <text x="448" y="49" fontSize="10" fill="var(--text-muted)">
        Picks one safe choice immediately, reducing to 1 subproblem
      </text>

      <rect x="462" y="76" width="100" height="32" rx="6" fill="var(--ok-soft)" stroke="var(--ok)" strokeWidth="1.6" />
      <text x="512" y="96" textAnchor="middle" fontSize="10.5" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
        State S₀
      </text>

      <line x1="562" y1="92" x2="612" y2="92" stroke="var(--ok)" strokeWidth="2" markerEnd="url(#algo4-gr-arr)" />

      <rect x="618" y="76" width="100" height="32" rx="6" fill="var(--ok-soft)" stroke="var(--ok)" strokeWidth="1.6" />
      <text x="668" y="96" textAnchor="middle" fontSize="10.5" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
        S₁ (1 branch)
      </text>

      <line x1="718" y1="92" x2="754" y2="92" stroke="var(--ok)" strokeWidth="2" markerEnd="url(#algo4-gr-arr)" />
      <text x="774" y="96" fontSize="11" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--ok)">
        S₂ …
      </text>

      <line x1="512" y1="108" x2="554" y2="138" stroke="var(--border)" strokeWidth="1.4" strokeDasharray="4 3" />
      <text x="612" y="140" fontSize="9.8" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        Pruned alternatives (never revisited!)
      </text>

      <rect x="448" y="162" width="364" height="34" rx="7" fill="var(--ok-soft)" stroke="var(--ok-border)" />
      <text x="630" y="183" textAnchor="middle" fontSize="10" fontWeight="600" fill="var(--ok)">
        Top-down commit: requires proof that some optimum contains g₁
      </text>
    </svg>
  );
}

function GreedyCounterexamplesSvg() {
  return (
    <svg
      viewBox="0 0 840 218"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 840, margin: '0 auto' }}
      role="img"
      aria-label="Counterexamples showing Earliest Finish Time failing on Weighted Interval Scheduling and value-to-weight density failing on 0/1 Knapsack"
    >
      {/* Left: Weighted Interval Scheduling Counterexample */}
      <rect x="12" y="10" width="396" height="198" rx="10" fill="var(--bg-elevated)" stroke="var(--danger)" strokeWidth="1.5" />
      <text x="28" y="32" fontSize="11.4" fontWeight="700" fill="var(--danger)">
        A. Weighted Interval Scheduling — EFT Fails
      </text>
      <text x="28" y="49" fontSize="10" fill="var(--text-muted)">
        Weights break unweighted Earliest Finish Time (EFT)
      </text>

      <rect x="34" y="68" width="144" height="30" rx="6" fill="var(--danger-soft)" stroke="var(--danger)" strokeWidth="1.5" />
      <text x="106" y="87" textAnchor="middle" fontSize="10" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--danger)">
        A [0, 3] w=2 (EFT)
      </text>

      <rect x="234" y="68" width="144" height="30" rx="6" fill="var(--danger-soft)" stroke="var(--danger)" strokeWidth="1.5" />
      <text x="306" y="87" textAnchor="middle" fontSize="10" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--danger)">
        C [5, 8] w=2
      </text>

      <rect x="92" y="112" width="232" height="32" rx="6" fill="var(--ok-soft)" stroke="var(--ok)" strokeWidth="1.8" />
      <text x="208" y="132" textAnchor="middle" fontSize="10.4" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--ok)">
        B [2, 6] w=10 (Optimal!)
      </text>

      <rect x="28" y="160" width="364" height="36" rx="7" fill="var(--bg-subtle)" stroke="var(--border-strong)" />
      <text x="210" y="182" textAnchor="middle" fontSize="10" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        EFT picks &#123;A, C&#125; = 4 &lt; Optimal &#123;B&#125; = 10 → Needs DP!
      </text>

      {/* Right: 0/1 Knapsack vs Fractional */}
      <rect x="432" y="10" width="396" height="198" rx="10" fill="var(--bg-elevated)" stroke="var(--warn)" strokeWidth="1.5" />
      <text x="448" y="32" fontSize="11.4" fontWeight="700" fill="var(--warn)">
        B. Knapsack Capacity W = 10 — Density v/w
      </text>
      <text x="448" y="49" fontSize="10" fill="var(--text-muted)">
        Greedy ratio works for Fractional, fails for discrete 0/1
      </text>

      <rect x="450" y="68" width="360" height="28" rx="6" fill="var(--danger-soft)" stroke="var(--danger)" strokeWidth="1.4" />
      <text x="630" y="86" textAnchor="middle" fontSize="10" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--danger)">
        Item 1: w=6, v=18 (v/w = 3.0) → leaves 4 slack!
      </text>

      <rect x="450" y="108" width="174" height="32" rx="6" fill="var(--ok-soft)" stroke="var(--ok)" strokeWidth="1.6" />
      <text x="537" y="128" textAnchor="middle" fontSize="9.8" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--ok)">
        Item 2: w=5, v=14 (2.8)
      </text>

      <rect x="636" y="108" width="174" height="32" rx="6" fill="var(--ok-soft)" stroke="var(--ok)" strokeWidth="1.6" />
      <text x="723" y="128" textAnchor="middle" fontSize="9.8" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--ok)">
        Item 3: w=5, v=14 (2.8)
      </text>

      <rect x="448" y="160" width="364" height="36" rx="7" fill="var(--bg-subtle)" stroke="var(--border-strong)" />
      <text x="630" y="182" textAnchor="middle" fontSize="10" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        0/1 Greedy = 18 vs. Opt = 28 | Fractional Greedy = 18 + 11.2 = 29.2
      </text>
    </svg>
  );
}

function PrefixTrieVsAmbiguousSvg() {
  return (
    <svg
      viewBox="0 0 840 220"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 840, margin: '0 auto' }}
      role="img"
      aria-label="Comparison between an ambiguous variable-length code and a prefix-free binary trie where every codeword sits exclusively on a leaf"
    >
      {/* Left: Ambiguous Code */}
      <rect x="12" y="10" width="380" height="200" rx="10" fill="var(--bg-elevated)" stroke="var(--danger)" strokeWidth="1.5" />
      <text x="28" y="32" fontSize="11.5" fontWeight="700" fill="var(--danger)">
        A. Non-Prefix-Free Code (Ambiguous!)
      </text>
      <text x="28" y="50" fontSize="10" fill="var(--text-muted)">
        Internal node codeword collides with longer descendants
      </text>

      <rect x="34" y="68" width="102" height="38" rx="6" fill="var(--bg-subtle)" stroke="var(--border-strong)" />
      <text x="85" y="91" textAnchor="middle" fontSize="10.8" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
        A → 0
      </text>
      <rect x="150" y="68" width="102" height="38" rx="6" fill="var(--bg-subtle)" stroke="var(--border-strong)" />
      <text x="201" y="91" textAnchor="middle" fontSize="10.8" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
        B → 1
      </text>
      <rect x="266" y="68" width="106" height="38" rx="6" fill="var(--danger-soft)" stroke="var(--danger)" strokeWidth="1.6" />
      <text x="319" y="91" textAnchor="middle" fontSize="10.8" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--danger)">
        C → 01
      </text>

      <rect x="34" y="128" width="338" height="64" rx="8" fill="var(--danger-soft)" stroke="var(--danger-border)" />
      <text x="203" y="152" textAnchor="middle" fontSize="11" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--danger)">
        Bitstring "0101" decodes ambiguously:
      </text>
      <text x="203" y="174" textAnchor="middle" fontSize="10.4" fontFamily="var(--font-mono)" fill="var(--text)">
        "ABAB" (0|1|0|1)  vs.  "CC" (01|01)  vs.  "CAB"
      </text>

      {/* Right: Prefix-Free Binary Trie */}
      <rect x="412" y="10" width="416" height="200" rx="10" fill="var(--bg-elevated)" stroke="var(--ok)" strokeWidth="1.5" />
      <text x="428" y="32" fontSize="11.5" fontWeight="700" fill="var(--ok)">
        B. Prefix-Free Binary Trie (Leaf-Only Codewords)
      </text>
      <text x="428" y="50" fontSize="10" fill="var(--text-muted)">
        Instantaneous single-pass decoding with zero delimiters
      </text>

      {/* Trie edges */}
      <line x1="600" y1="74" x2="500" y2="122" stroke="var(--ok)" strokeWidth="2" />
      <line x1="600" y1="74" x2="690" y2="122" stroke="var(--accent)" strokeWidth="2" />
      <line x1="690" y1="122" x2="625" y2="174" stroke="var(--ok)" strokeWidth="1.8" />
      <line x1="690" y1="122" x2="755" y2="174" stroke="var(--ok)" strokeWidth="1.8" />

      {/* Bit labels clear of nodes */}
      <rect x="530" y="84" width="20" height="16" rx="4" fill="var(--bg-elevated)" stroke="var(--border-strong)" />
      <text x="540" y="96" textAnchor="middle" fontSize="9.8" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--accent)">0</text>
      <rect x="646" y="84" width="20" height="16" rx="4" fill="var(--bg-elevated)" stroke="var(--border-strong)" />
      <text x="656" y="96" textAnchor="middle" fontSize="9.8" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--accent)">1</text>
      <rect x="636" y="138" width="20" height="16" rx="4" fill="var(--bg-elevated)" stroke="var(--border-strong)" />
      <text x="646" y="150" textAnchor="middle" fontSize="9.8" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--accent)">0</text>
      <rect x="724" y="138" width="20" height="16" rx="4" fill="var(--bg-elevated)" stroke="var(--border-strong)" />
      <text x="734" y="150" textAnchor="middle" fontSize="9.8" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--accent)">1</text>

      {/* Nodes */}
      <circle cx="600" cy="72" r="12" fill="var(--bg-subtle)" stroke="var(--border-strong)" strokeWidth="1.6" />
      <circle cx="690" cy="122" r="12" fill="var(--bg-subtle)" stroke="var(--accent)" strokeWidth="1.6" />

      <rect x="450" y="122" width="100" height="30" rx="6" fill="var(--ok-soft)" stroke="var(--ok)" strokeWidth="1.6" />
      <text x="500" y="141" textAnchor="middle" fontSize="10.4" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--ok)">
        A → 0
      </text>

      <rect x="575" y="168" width="100" height="30" rx="6" fill="var(--ok-soft)" stroke="var(--ok)" strokeWidth="1.6" />
      <text x="625" y="187" textAnchor="middle" fontSize="10.4" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--ok)">
        B → 10
      </text>

      <rect x="705" y="168" width="100" height="30" rx="6" fill="var(--ok-soft)" stroke="var(--ok)" strokeWidth="1.6" />
      <text x="755" y="187" textAnchor="middle" fontSize="10.4" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--ok)">
        C → 11
      </text>
    </svg>
  );
}

const HUFFMAN_CODE = `from collections import deque

def huffman_sorted(freqs: list[int]) -> int:
    # Precondition: freqs is non-decreasing (O(n) after counting/radix sort)
    q_leaves = deque(freqs)
    q_merged: deque[int] = deque()
    total_bits = 0

    def pop_min() -> int:
        if not q_merged:
            return q_leaves.popleft()
        if not q_leaves:
            return q_merged.popleft()
        return q_leaves.popleft() if q_leaves[0] <= q_merged[0] else q_merged.popleft()

    while len(q_leaves) + len(q_merged) > 1:
        a = pop_min()
        b = pop_min()
        merged = a + b
        total_bits += merged
        q_merged.append(merged)

    return total_bits`;

export const greedyExchangeAndHuffmanTopic: Topic = {
  id: 'greedy-exchange-and-huffman',
  number: '5.1',
  title: 'Greedy Choice, Exchange Arguments & Huffman Coding',
  summary:
    'Formalize when irreversible local choices preserve global optimality via "stays ahead" and exchange proofs, diagnose weighted counterexamples, and construct optimal prefix-free Huffman trees.',
  status: 'ready',
  sections: [
    {
      id: 'greedy-choice-exchange-scheduling',
      number: '5.1.1',
      title: 'Greedy Choice Property, Exchange Arguments & Scheduling',
      depth: 'concept',
      summary:
        'Contrast Dynamic Programming with greedy commitment, prove Earliest Finish Time scheduling via "stays ahead" and exchange, and pinpoint where weights break greedy rules.',
      prerequisites: ['Chapter 2 (algo-01-amortized)', 'Chapter 4 (algo-03-dp)'],
      terms: [
        'Greedy Choice Property',
        'Exchange Argument',
        'Greedy Stays Ahead',
        'Earliest Finish Time (EFT)',
        'Interval Partitioning',
      ],
      slides: [
        {
          id: 'greedy-choice-vs-dp',
          title: 'The Greedy Paradigm: Greedy Choice vs. Optimal Substructure',
          subtitle: 'Why greedy algorithms commit top-down along one branch instead of sweeping a Dynamic Programming (DP) Directed Acyclic Graph (DAG)',
          tag: 'Concept · Greedy Foundations',
          fragments: 2,
          takeaway:
            'A greedy algorithm is correct only when both Optimal Substructure and the Greedy Choice Property hold: a locally optimal first step belongs to at least one globally optimal solution.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
              <GreedyVsDpSvg />
              <div className="lab-grid-2">
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box">
                    <div className="panel-box-title">1. Greedy Choice Property</div>
                    <p style={{ margin: 0, fontSize: '0.82rem', color: 'var(--text-secondary)' }}>
                      Unlike Dynamic Programming (DP), which compares every outgoing edge from state{' '}
                      <MathFormula tex="S_0" />, greedy proves upfront that some optimal solution{' '}
                      <MathFormula tex="O" /> contains the local winner <MathFormula tex="g_1" />—so only one
                      subproblem remains.
                    </p>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box">
                    <div className="panel-box-title">2. Two Standard Proof Templates</div>
                    <p style={{ margin: 0, fontSize: '0.82rem', color: 'var(--text-secondary)' }}>
                      <strong>Greedy Stays Ahead:</strong> show step-by-step that <MathFormula tex="g_k" /> beats{' '}
                      <MathFormula tex="o_k" /> on a progress metric. <strong>Exchange Argument:</strong> transform any
                      optimum <MathFormula tex="O" /> into <MathFormula tex="O'" /> containing{' '}
                      <MathFormula tex="g_1" /> without worsening cost.
                    </p>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                Every greedy proof starts by assuming an arbitrary optimal solution <MathFormula tex="O" /> exists
                (not just one!) and showing you can swap its divergent element with the greedy choice{' '}
                <MathFormula tex="g_1" /> without violating feasibility or objective value.
              </p>
              <Callout kind="pitfall" title="Heuristics vs. Exact Greedy">
                Greedy rules are easy to invent and fast to code, which makes false positives treacherous. Always try
                to construct a 3-element counterexample before attempting an exchange proof.
              </Callout>
            </>
          ),
          terms: ['Greedy Choice Property', 'Exchange Argument', 'Greedy Stays Ahead'],
          references: [
            {
              label: 'Algorithm Design (Ch. 4: Greedy Algorithms)',
              authors: 'Kleinberg, J. & Tardos, É.',
              venue: 'Pearson / Addison-Wesley',
              year: 2005,
            },
            {
              label: 'Introduction to Algorithms (4th ed., Ch. 15: Greedy Algorithms)',
              authors: 'Cormen, T. H., Leiserson, C. E., Rivest, R. L. & Stein, C.',
              venue: 'MIT Press',
              year: 2022,
            },
          ],
        },
        {
          id: 'interval-scheduling-proof',
          title: 'Interval Scheduling: Earliest Finish Time (EFT) Proof',
          subtitle: 'Proving maximum cardinality non-overlapping intervals via "stays ahead" induction and exchange',
          tag: 'Concept · Scheduling Proof',
          fragments: 0,
          takeaway:
            'Sorting intervals by Earliest Finish Time (EFT) maximizes the remaining timeline after every pick: f(g_k) ≤ f(o_k) inductively forces |G| ≥ |O|.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.8rem' }}>
              <Derivation
                title="Stays-Ahead & Exchange Proof for Earliest Finish Time (EFT)"
                revealAllByDefault={false}
                steps={[
                  {
                    label: 'Sort and select greedily',
                    tex: 'G = (g_1, g_2, \\dots, g_k) \\quad \\text{sorted by } f(g_1) \\le f(g_2) \\le \\dots',
                    note: 'At each step, pick the compatible interval with the minimum finish time f(i).',
                  },
                  {
                    label: 'Compare against any optimal schedule O',
                    tex: 'O = (o_1, o_2, \\dots, o_m) \\quad \\text{with } f(o_1) \\le s(o_2) < f(o_2) \\le \\dots',
                    note: 'Order any optimal solution O chronologically; assume |O| = m ≥ k for contradiction.',
                  },
                  {
                    label: 'Inductive Stays-Ahead Invariant',
                    tex: 'f(g_r) \\le f(o_r) \\quad \\forall\\, r \\in \\{1, \\dots, k\\}',
                    note: 'Base r=1 holds since g_1 has globally smallest finish time. Step r: s(o_r) ≥ f(o_{r-1}) ≥ f(g_{r-1}), so o_r was eligible when EFT picked g_r, forcing f(g_r) ≤ f(o_r).',
                  },
                  {
                    label: 'Contradiction if O has more intervals (m > k)',
                    tex: 's(o_{k+1}) \\ge f(o_k) \\ge f(g_k) \\implies o_{k+1} \\text{ is compatible with } g_k',
                    note: 'If m > k, o_{k+1} starts after f(g_k), so EFT would not have stopped at k. Hence k = m = |O|.',
                  },
                ]}
              />
            </div>
          ),
          notes: (
            <p>
              Equivalently, replacing <MathFormula tex="o_1" /> with <MathFormula tex="g_1" /> in{' '}
              <MathFormula tex="O" /> preserves feasibility because <MathFormula tex="f(g_1) \le f(o_1) \le s(o_2)" />.
              Competing greedy rules—Earliest Start Time (EST), Shortest Duration, and Fewest Conflicts—all fail on
              simple 3- or 11-interval counterexamples.
            </p>
          ),
          terms: ['Earliest Finish Time (EFT)', 'Greedy Stays Ahead'],
        },
        {
          id: 'greedy-counterexamples-weighted',
          title: 'When Greedy Fails: Weighted Intervals, 0/1 Knapsack & Partitioning',
          subtitle: 'Recognizing the exact boundary between greedy scheduling and Dynamic Programming (DP)',
          tag: 'Concept · Counterexamples',
          fragments: 2,
          takeaway:
            'Adding arbitrary interval weights or indivisible item weights breaks greedy commitment, whereas Interval Partitioning (minimum machines) succeeds greedily by Earliest Start Time (EST) matching max depth d.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
              <GreedyCounterexamplesSvg />
              <div className="lab-grid-2">
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box">
                    <div className="panel-box-title">1. Why Weights Force DP</div>
                    <p style={{ margin: 0, fontSize: '0.82rem', color: 'var(--text-secondary)' }}>
                      In Weighted Interval Scheduling and 0/1 Knapsack, an early local optimum can block a heavier
                      combination. Both require Dynamic Programming (DP) (<MathFormula tex="O(n \log n)" /> via binary
                      search predecessor <MathFormula tex="p(j)" /> for weighted intervals).
                    </p>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box">
                    <div className="panel-box-title">2. Interval Partitioning (All Jobs)</div>
                    <p style={{ margin: 0, fontSize: '0.82rem', color: 'var(--text-secondary)' }}>
                      When scheduling <em>every</em> interval onto minimum rooms, sort by{' '}
                      <strong>Earliest Start Time (EST)</strong> using a min-heap of room finish times. Rooms used
                      never exceed overlap depth <MathFormula tex="d" />, which is a hard lower bound!
                    </p>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                Notice the sharp contrast: Interval <em>Scheduling</em> (maximize subset on 1 machine) uses Earliest
                Finish Time (EFT), whereas Interval <em>Partitioning</em> (schedule all intervals onto minimum
                machines) uses Earliest Start Time (EST) and achieves the interval-graph chromatic number{' '}
                <MathFormula tex="d" />.
              </p>
              <Callout kind="invariant" title="Fractional vs. 0/1 Knapsack">
                Allowing fractions makes Knapsack divisible: sorting by <MathFormula tex="v_i / w_i" /> leaves zero
                wasted capacity, so an exchange argument works cleanly in <MathFormula tex="O(n \log n)" /> (or{' '}
                <MathFormula tex="O(n)" /> via weighted median selection).
              </Callout>
            </>
          ),
          terms: ['Interval Partitioning'],
        },
        {
          id: 'greedy-check-scheduling',
          title: 'Diagnostic Check: Greedy Scheduling vs. DP Boundaries',
          subtitle: 'Predict → Observe → Explain',
          tag: 'Retrieval Check · Section 5.1.1',
          fragments: 0,
          takeaway:
            'Interval Partitioning minimizes machines by sorting by Earliest Start Time (EST) to match overlap depth d, whereas Weighted Interval Scheduling breaks EFT and requires O(n log n) DP.',
          visual: (
            <CheckQuestion
              scenario="You must assign n Central Processing Unit (CPU) jobs with start/finish times [s_i, f_i) so EVERY job executes without overlap, using the MINIMUM number of machines."
              prompt="Which greedy rule solves this Interval Partitioning problem optimally, and why does it work?"
              options={[
                {
                  id: 'a',
                  label: 'Sort by Earliest Finish Time (EFT); bounds machine count below max weight',
                  detail: 'EFT ensures each machine stays ahead and leaves maximum idle gaps.',
                },
                {
                  id: 'b',
                  label: 'Sort by Earliest Start Time (EST); machine count matches overlap depth d',
                  detail: 'When a job opens a new machine, d-1 prior jobs overlap at its start s_j.',
                },
                {
                  id: 'c',
                  label: 'Sort by Shortest Duration (f_i - s_i); packs tight gaps in O(n) time',
                  detail: 'Short intervals fill idle gaps between long tasks without splitting.',
                },
                {
                  id: 'd',
                  label: 'No greedy rule works; Interval Partitioning requires 0/1 Knapsack DP',
                  detail: 'All-job scheduling is intractable unless job durations are powers of two.',
                },
              ]}
              correctId="b"
              explanation="When sorting by Earliest Start Time (EST) and assigning each job j to any free machine (tracked via a min-heap of finish times), opening a k-th machine at time s_j means all k-1 existing machines are busy at s_j. Thus k intervals overlap simultaneously at s_j, proving k <= depth d <= OPT."
            />
          ),
          notes: (
            <p>
              Interval graphs are chordal (perfect graphs), so chromatic number equals clique size{' '}
              <MathFormula tex="d" />. A simple sweep-line with a min-heap constructs the optimal coloring in{' '}
              <MathFormula tex="O(n \log n)" /> time.
            </p>
          ),
        },
      ],
    },
    {
      id: 'huffman-prefix-coding',
      number: '5.1.2',
      title: 'Huffman Prefix-Free Trees & Exchange Optimality',
      depth: 'mechanism',
      summary:
        'Connect prefix-free binary tries to Kraft–McMillan and Shannon entropy, prove Huffman optimality by sibling exchange, and build optimal trees in O(n) when pre-sorted.',
      prerequisites: ['Section 5.1.1 (Exchange Arguments)'],
      terms: [
        'Prefix-Free Code',
        'Weighted External Path Length',
        'Kraft–McMillan Inequality',
        'Huffman Tree',
      ],
      slides: [
        {
          id: 'huffman-prefix-kraft-entropy',
          title: 'Prefix-Free Codes, Kraft–McMillan & Shannon Entropy',
          subtitle: 'Why leaf-only binary tries guarantee instantaneous decoding and saturate source entropy within 1 bit',
          tag: 'Mechanism · Source Coding',
          fragments: 2,
          takeaway:
            'Any uniquely decodable binary code obeys Kraft–McMillan ∑ 2^(-ℓ_i) ≤ 1, and Huffman constructs a full prefix-free binary trie minimizing expected code length within [H(X), H(X) + 1).',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
              <PrefixTrieVsAmbiguousSvg />
              <div className="lab-grid-2">
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box">
                    <div className="panel-box-title">1. Weighted External Path Length</div>
                    <MathFormula tex="B(T) = \sum_{i=1}^{n} f_i \cdot \mathrm{depth}_T(i), \quad \sum_{i=1}^{n} 2^{-\ell_i} \le 1" display />
                    <p style={{ margin: 0, fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                      Every prefix-free tree is full (every internal node has 2 children) and obeys Kraft–McMillan:
                      shortening one codeword expands its subtree shadow, consuming <MathFormula tex="2^{-\ell_i}" /> budget.
                    </p>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box">
                    <div className="panel-box-title">2. Shannon Source-Coding Bound</div>
                    <MathFormula tex="H(X) \le \mathbb{E}[\ell_{\text{Huffman}}] &lt; H(X) + 1" display />
                    <p style={{ margin: 0, fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                      With probabilities <MathFormula tex="p_i = f_i / \sum f_j" /> and entropy{' '}
                      <MathFormula tex="H(X) = -\sum p_i \log_2 p_i" />, Huffman is optimal symbol-by-symbol, losing at
                      most 1 bit/symbol to integer lengths (avoided by Arithmetic / Asymmetric Numeral Systems (ANS) coding).
                    </p>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                Notice that an optimal prefix-free tree for <MathFormula tex="n \ge 2" /> positive frequencies is ALWAYS
                a <em>full</em> binary tree: if an internal node had only 1 child, splicing that child up reduces every
                descendant depth by 1 without breaking prefix-freeness.
              </p>
              <Callout kind="production" title="Canonical Huffman in DEFLATE, gzip & zstd">
                Production codecs never serialize pointer trees. They transmit only codeword bit-lengths{' '}
                <MathFormula tex="\ell_i" /> and reconstruct deterministic <strong>Canonical Huffman</strong> bitstrings
                sorted by <MathFormula tex="(\ell_i, \text{symbol})" /> for table-lookup decoding.
              </Callout>
            </>
          ),
          terms: ['Prefix-Free Code', 'Weighted External Path Length', 'Kraft–McMillan Inequality'],
          references: [
            {
              label: 'A Method for the Construction of Minimum-Redundancy Codes',
              authors: 'Huffman, D. A.',
              venue: 'Proceedings of the IRE, 40(9), pp. 1098–1101',
              year: 1952,
            },
            {
              label: 'A Mathematical Theory of Communication',
              authors: 'Shannon, C. E.',
              venue: 'Bell System Technical Journal, 27(3), pp. 379–423',
              year: 1948,
            },
          ],
        },
        {
          id: 'huffman-exchange-and-code',
          title: 'Huffman Exchange Proof & Sorted Two-Queue O(n) Build',
          subtitle: 'Proving deepest-sibling exchange and replacing the O(n log n) heap when frequencies are pre-sorted',
          tag: 'Mechanism · Algorithm & Proof',
          fragments: 0,
          takeaway:
            'Swapping the two lowest-frequency symbols x, y into the deepest sibling pair never increases B(T), and merging them reduces the n-symbol problem to an (n−1)-symbol subproblem.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
              <Derivation
                title="Huffman Two-Step Exchange Optimality Proof"
                revealAllByDefault={false}
                steps={[
                  {
                    label: 'Deepest-Sibling Exchange Lemma',
                    tex: 'B(T) - B(T\') = (f_a - f_x)(d_a - d_x) \\ge 0',
                    note: 'Let x, y be the two smallest frequencies and a, b be sibling leaves at max depth. Since f_a ≥ f_x and d_a ≥ d_x, swapping x ↔ a and y ↔ b cannot increase B(T).',
                  },
                  {
                    label: 'Optimal Substructure via Leaf Contraction',
                    tex: 'B(T) = B(T\') + f_x + f_y \\quad \\text{where } f_z = f_x + f_y',
                    note: 'Replacing siblings x, y at depth d with merged node z at depth d − 1 drops path cost by (f_x + f_y)·d − (f_x + f_y)·(d − 1) = f_x + f_y, independent of tree shape!',
                  },
                  {
                    label: 'Inductive Optimality',
                    tex: 'T\' \\text{ optimal for } (S \\setminus \\{x, y\\}) \\cup \\{z\\} \\implies T \\text{ optimal for } S',
                    note: 'Any tree beating T would contract into a tree beating T\', contradicting optimality of T\' at size n − 1.',
                  },
                ]}
              />
              <CodeWalkthrough
                title="Sorted Two-Queue Huffman Construction — O(n) Time"
                filename="huffman_two_queue.py"
                language="python"
                code={HUFFMAN_CODE}
                steps={[
                  {
                    title: '1. Two Monotonic Queues',
                    lines: [3, 4, 5, 6],
                    explanation:
                      'Because merged weights strictly increase whenever frequencies are non-negative, q_merged stays naturally sorted without a priority queue.',
                    tag: 'Invariant',
                  },
                  {
                    title: '2. O(1) Minimum Extraction',
                    lines: [9, 10, 11, 12, 13],
                    explanation:
                      'Compare only the two queue heads (q_leaves[0] vs. q_merged[0]) instead of paying O(log n) heap sift-downs.',
                    tag: 'Fast Path',
                  },
                  {
                    title: '3. Merge and Accumulate Path Cost',
                    lines: [15, 16, 17, 18, 19, 20],
                    explanation:
                      'Each merge increases total_bits by a + b (the exact B(T) = B(T\') + f_x + f_y recurrence), finishing in O(n) total operations.',
                    tag: 'Recurrence',
                  },
                ]}
              />
            </div>
          ),
          notes: (
            <p>
              With arbitrary unsorted weights, building Huffman costs <MathFormula tex="O(n \log n)" /> using a binary
              min-heap. When symbols are already frequency-sorted (or alphabet size <MathFormula tex="\sigma" /> allows
              counting sort), the two-queue trick drops tree construction to strictly <MathFormula tex="O(n)" />.
            </p>
          ),
          terms: ['Huffman Tree'],
        },
        {
          id: 'greedy-check-huffman',
          title: 'Diagnostic Check: Huffman Exchange & Queue Monotonicity',
          subtitle: 'Predict → Observe → Explain',
          tag: 'Retrieval Check · Section 5.1.2',
          fragments: 0,
          takeaway:
            'Two-queue Huffman runs in O(n) because merged node weights are monotonically non-decreasing, and swapping two lowest-frequency symbols to maximum depth never increases B(T).',
          visual: (
            <CheckQuestion
              scenario="You pre-sort symbol frequencies in non-decreasing order into q_leaves and maintain merged internal nodes in a second First-In, First-Out (FIFO) queue q_merged."
              prompt="Why does popping only from the front of q_leaves or q_merged always yield the global minimum weight in O(1)?"
              options={[
                {
                  id: 'a',
                  label: 'Each new merge sums the two smallest available weights, keeping q_merged sorted',
                  detail: 'Non-negative weights ensure a_k + b_k >= a_{k-1} + b_{k-1} at every step.',
                },
                {
                  id: 'b',
                  label: 'Kraft–McMillan forces internal node weights to halve at each tree depth',
                  detail: 'Weights strictly shrink upward so q_merged stays sorted in reverse order.',
                },
                {
                  id: 'c',
                  label: 'Shannon entropy bounds all merged weights below H(X) + 1 bits per node',
                  detail: 'Small bounded integers allow O(1) FIFO lookup without comparing queue heads.',
                },
                {
                  id: 'd',
                  label: 'Prefix-free tries have at most log₂ n leaves, so queue length stays constant',
                  detail: 'Scanning a constant-size queue takes O(1) regardless of sortedness.',
                },
              ]}
              correctId="a"
              explanation="At step k, we extract the two smallest remaining weights a_k <= b_k from the heads of the two sorted queues. Since all subsequent queue elements are >= a_k and >= b_k (and weights are non-negative), the next merge sum a_{k+1} + b_{k+1} >= a_k + b_k, keeping q_merged monotonically non-decreasing."
            />
          ),
          notes: (
            <p>
              Watch out for negative weights: if an algorithmic variant ever had negative weights,{' '}
              <code>q_merged</code> would lose monotonicity and you would need a min-heap again. For standard Huffman
              frequencies (<MathFormula tex="f_i \ge 0" />), two-queue <MathFormula tex="O(n)" /> is exact.
            </p>
          ),
        },
      ],
    },
  ],
};
