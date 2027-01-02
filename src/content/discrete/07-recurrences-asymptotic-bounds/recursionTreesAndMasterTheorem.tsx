import type { Topic } from '@/types/content';
import { Callout } from '@/components/Callout';
import {
  CheckQuestion,
  CodeWalkthrough,
  Derivation,
  Fragment,
  MathFormula,
} from '@/primitives';
import { RecurrenceTreeMasterLab } from './labs/RecurrenceTreeMasterLab';

function ConcreteRecursionTreeSvg() {
  const levels = [
    { lbl: 'Lvl 0', y: 58, nodes: [{ x: 252, txt: '8' }], sum: '1 × 8 = 8', tone: 'accent' as const },
    { lbl: 'Lvl 1', y: 108, nodes: [{ x: 162, txt: '4' }, { x: 342, txt: '4' }], sum: '2 × 4 = 8', tone: 'teal' as const },
    { lbl: 'Lvl 2', y: 158, nodes: [{ x: 117, txt: '2' }, { x: 207, txt: '2' }, { x: 297, txt: '2' }, { x: 387, txt: '2' }], sum: '4 × 2 = 8', tone: 'purple' as const },
    { lbl: 'Lvl 3', y: 208, nodes: [{ x: 94, txt: '1' }, { x: 140, txt: '1' }, { x: 184, txt: '1' }, { x: 230, txt: '1' }, { x: 274, txt: '1' }, { x: 320, txt: '1' }, { x: 364, txt: '1' }, { x: 410, txt: '1' }], sum: '8 × 1 = 8', tone: 'ok' as const },
  ];

  const edges = [
    [252, 70, 162, 96], [252, 70, 342, 96],
    [162, 120, 117, 146], [162, 120, 207, 146],
    [342, 120, 297, 146], [342, 120, 387, 146],
    [117, 170, 94, 196], [117, 170, 140, 196],
    [207, 170, 184, 196], [207, 170, 230, 196],
    [297, 170, 274, 196], [297, 170, 320, 196],
    [387, 170, 364, 196], [387, 170, 410, 196],
  ];

  const legend = [
    { sym: 'Level i', desc: 'Call depth (root = 0, leaves = log_b n)' },
    { sym: 'a = 2', desc: 'Branching factor: child calls per node' },
    { sym: 'b = 2', desc: 'Shrink factor: input drops n → n / b' },
    { sym: 'f(n/bⁱ)', desc: 'Work done inside ONE node at level i' },
    { sym: 'n^(log_b a)', desc: 'Watershed = leaf count (here 8¹ = 8)' },
  ];

  return (
    <svg
      viewBox="0 0 820 252"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 820, margin: '0 auto' }}
      role="img"
      aria-label="Concrete recursion tree trace for T(n) = 2T(n/2) + n with T(1) = 1 at n = 8, showing four levels summing to 8, 8, 8, and 8 for a total of 32, alongside a plain-English glossary of a, b, level i, f(n/b^i), and watershed n^(log_b a)"
    >
      {/* Left: Concrete n = 8 tree */}
      <rect x="12" y="10" width="510" height="232" rx="10" fill="var(--bg-elevated)" stroke="var(--accent)" strokeWidth="1.6" />
      <text x="28" y="32" fontSize="11.2" fontWeight="700" fill="var(--accent)">
        Concrete Trace: T(n) = 2T(n/2) + n,  T(1) = 1  at  n = 8
      </text>

      {levels.map((lv) => (
        <g key={lv.lbl}>
          <line x1="60" y1={lv.y} x2="432" y2={lv.y} stroke="var(--border)" strokeDasharray="3 3" />
          <text x="24" y={lv.y + 3.5} fontSize="9.2" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text-muted)">
            {lv.lbl}
          </text>
          <text x="508" y={lv.y + 3.5} textAnchor="end" fontSize="9.4" fontWeight="700" fontFamily="var(--font-mono)" fill={`var(--${lv.tone})`}>
            {lv.sum}
          </text>
        </g>
      ))}

      {edges.map(([x1, y1, x2, y2], idx) => (
        <line key={idx} x1={x1} y1={y1} x2={x2} y2={y2} stroke="var(--border-strong)" strokeWidth="1.4" />
      ))}

      {levels.map((lv) =>
        lv.nodes.map((nd, idx) => {
          const w = lv.lbl === 'Lvl 3' ? 30 : 36;
          return (
            <g key={`${lv.lbl}-${idx}`}>
              <rect
                x={nd.x - w / 2}
                y={lv.y - 12}
                width={w}
                height="24"
                rx="6"
                fill={`var(--${lv.tone}-soft)`}
                stroke={`var(--${lv.tone})`}
                strokeWidth="1.4"
              />
              <text x={nd.x} y={lv.y + 3.5} textAnchor="middle" fontSize="9.6" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
                {nd.txt}
              </text>
            </g>
          );
        })
      )}

      <text x="267" y="232" textAnchor="middle" fontSize="9.4" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--ok)">
        Total T(8) = 8 + 8 + 8 + 8 = 32 = 8·(log₂ 8 + 1)
      </text>

      {/* Right: Plain-English Variable Legend */}
      <rect x="536" y="10" width="272" height="232" rx="10" fill="var(--bg-elevated)" stroke="var(--ok)" strokeWidth="1.6" />
      <text x="552" y="32" fontSize="11.2" fontWeight="700" fill="var(--ok)">
        Variable Primer (Plain English)
      </text>
      <text x="552" y="48" fontSize="9.1" fill="var(--text-muted)">
        Template: T(n) = a·T(n/b) + f(n)
      </text>

      {legend.map((item, idx) => {
        const y = 60 + idx * 34;
        return (
          <g key={item.sym}>
            <rect x="548" y={y} width="248" height="28" rx="6" fill="var(--bg-subtle)" stroke="var(--border)" />
            <text x="560" y={y + 12.5} fontSize="9.4" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--accent)">
              {item.sym}
            </text>
            <text x="560" y={y + 23.5} fontSize="8.9" fill="var(--text-secondary)">
              {item.desc}
            </text>
          </g>
        );
      })}
    </svg>
  );
}

function RecursionTreeAnatomySvg() {
  return (
    <svg
      viewBox="0 0 820 228"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 820, margin: '0 auto' }}
      role="img"
      aria-label="Generic recursion tree for T(n) = aT(n/b) + f(n) showing per-level node counts, subproblem sizes, level cost sums, and three geometric regimes"
    >
      {/* Left panel: Generic tree */}
      <rect x="12" y="10" width="482" height="208" rx="10" fill="var(--bg-elevated)" stroke="var(--accent)" strokeWidth="1.6" />
      <text x="26" y="31" fontSize="11.2" fontWeight="700" fill="var(--accent)">
        A. Unrolling T(n) = a·T(n/b) + f(n) Level by Level
      </text>

      {/* Level labels */}
      {[
        { lvl: 'Lvl 0', y: 62, cost: 'f(n)' },
        { lvl: 'Lvl 1', y: 118, cost: 'a·f(n/b)' },
        { lvl: 'Lvl i', y: 174, cost: 'aⁱ·f(n/bⁱ)' },
      ].map((row) => (
        <g key={row.lvl}>
          <line x1="54" y1={row.y} x2="404" y2={row.y} stroke="var(--border)" strokeDasharray="3 3" />
          <text x="20" y={row.y + 3.5} fontSize="9.3" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text-muted)">
            {row.lvl}
          </text>
          <text x="482" y={row.y + 3.5} textAnchor="end" fontSize="9.8" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
            {row.cost}
          </text>
        </g>
      ))}

      {/* Tree edges */}
      <line x1="224" y1="75" x2="148" y2="105" stroke="var(--border-strong)" strokeWidth="1.6" />
      <line x1="224" y1="75" x2="300" y2="105" stroke="var(--border-strong)" strokeWidth="1.6" />
      <line x1="148" y1="131" x2="112" y2="161" stroke="var(--border-strong)" strokeWidth="1.6" />
      <line x1="300" y1="131" x2="336" y2="161" stroke="var(--border-strong)" strokeWidth="1.6" />

      {/* Level 0 node */}
      <rect x="192" y="49" width="64" height="26" rx="7" fill="var(--accent-soft)" stroke="var(--accent)" strokeWidth="1.6" />
      <text x="224" y="66" textAnchor="middle" fontSize="10.2" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
        f(n)
      </text>

      {/* Level 1 nodes */}
      {[148, 300].map((cx) => (
        <g key={`l1-${cx}`}>
          <rect x={cx - 33} y="105" width="66" height="26" rx="7" fill="var(--teal-soft)" stroke="var(--teal)" strokeWidth="1.5" />
          <text x={cx} y="122" textAnchor="middle" fontSize="10" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
            f(n/b)
          </text>
        </g>
      ))}
      <text x="224" y="122" textAnchor="middle" fontSize="11" fontWeight="700" fill="var(--text-muted)">
        ··· a× ···
      </text>

      {/* Level i nodes */}
      {[112, 336].map((cx) => (
        <g key={`li-${cx}`}>
          <rect x={cx - 36} y="161" width="72" height="26" rx="7" fill="var(--purple-soft)" stroke="var(--purple)" strokeWidth="1.5" />
          <text x={cx} y="178" textAnchor="middle" fontSize="9.8" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
            f(n/bⁱ)
          </text>
        </g>
      ))}
      <text x="224" y="178" textAnchor="middle" fontSize="11" fontWeight="700" fill="var(--text-muted)">
        ··· aⁱ× ···
      </text>

      <text x="253" y="207" textAnchor="middle" fontSize="9.5" fontWeight="600" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        Height h = log_b(n)  ·  Leaves = a^(log_b n) = n^(log_b a)
      </text>

      {/* Right panel: Three geometric row-sum regimes */}
      <rect x="508" y="10" width="300" height="208" rx="10" fill="var(--bg-elevated)" stroke="var(--ok)" strokeWidth="1.6" />
      <text x="524" y="31" fontSize="11.2" fontWeight="700" fill="var(--ok)">
        B. Total Tree Sum = Σᵢ aⁱ·f(n/bⁱ) + Leaves
      </text>

      {[
        {
          title: 'Row Ratio r < 1 (Decaying)',
          body: 'Top-heavy geometric series: root f(n) dominates',
          tone: 'teal',
          y: 46,
        },
        {
          title: 'Row Ratio r = 1 (Constant Rows)',
          body: 'All log_b(n) levels tie: Θ(f(n) · log n)',
          tone: 'accent',
          y: 102,
        },
        {
          title: 'Row Ratio r > 1 (Growing)',
          body: 'Bottom-heavy series: n^(log_b a) leaves dominate',
          tone: 'purple',
          y: 158,
        },
      ].map((card) => (
        <g key={card.title}>
          <rect
            x="522"
            y={card.y}
            width="272"
            height="46"
            rx="7"
            fill={`var(--${card.tone}-soft)`}
            stroke={`var(--${card.tone})`}
            strokeWidth="1.3"
          />
          <text x="534" y={card.y + 18} fontSize="10.2" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
            {card.title}
          </text>
          <text x="534" y={card.y + 35} fontSize="9.3" fill="var(--text-secondary)">
            {card.body}
          </text>
        </g>
      ))}
    </svg>
  );
}

function MasterTheoremCasesSvg() {
  const cols = [
    {
      badge: 'Case 1 · Leaves Dominate',
      cond: 'f(n) = O(n^(log_b a − ε))',
      detail: 'for some constant ε > 0',
      result: 'T(n) = Θ(n^(log_b a))',
      example: 'Karatsuba: 3T(n/2)+n ⇒ Θ(n^1.585)',
      example2: 'Strassen: 7T(n/2)+n² ⇒ Θ(n^2.807)',
      tone: 'purple',
      x: 12,
    },
    {
      badge: 'Case 2 · Watershed Tie',
      cond: 'f(n) = Θ(n^(log_b a) · logᵏ n)',
      detail: 'standard polylog k ≥ 0',
      result: 'T(n) = Θ(n^(log_b a) · log^(k+1) n)',
      example: 'Merge Sort (k=0): Θ(n log n)',
      example2: 'k=1: 2T(n/2)+n log n ⇒ Θ(n log² n)',
      tone: 'accent',
      x: 282,
    },
    {
      badge: 'Case 3 · Root + Regularity',
      cond: 'f(n) = Ω(n^(log_b a + ε))',
      detail: 'AND a·f(n/b) ≤ c·f(n), c < 1',
      result: 'T(n) = Θ(f(n))',
      example: 'Root-heavy: 2T(n/4)+n ⇒ Θ(n)',
      example2: 'Binary Search? Case 2 (k = 0)!',
      tone: 'ok',
      x: 552,
    },
  ] as const;

  return (
    <svg
      viewBox="0 0 820 206"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 820, margin: '0 auto' }}
      role="img"
      aria-label="Three cases of the Master Theorem comparing f(n) against the critical watershed n^(log_b a)"
    >
      {cols.map((col) => (
        <g key={col.badge}>
          <rect
            x={col.x}
            y="10"
            width="256"
            height="186"
            rx="10"
            fill="var(--bg-elevated)"
            stroke={`var(--${col.tone})`}
            strokeWidth="1.6"
          />
          <rect
            x={col.x + 12}
            y="22"
            width="232"
            height="24"
            rx="6"
            fill={`var(--${col.tone}-soft)`}
          />
          <text
            x={col.x + 128}
            y="38"
            textAnchor="middle"
            fontSize="9.8"
            fontWeight="700"
            fontFamily="var(--font-mono)"
            fill={`var(--${col.tone})`}
          >
            {col.badge}
          </text>

          <text x={col.x + 128} y="68" textAnchor="middle" fontSize="9.5" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
            {col.cond}
          </text>
          <text x={col.x + 128} y="85" textAnchor="middle" fontSize="9.0" fill="var(--text-muted)">
            {col.detail}
          </text>

          <rect x={col.x + 12} y="98" width="232" height="32" rx="6" fill="var(--bg-subtle)" stroke={`var(--${col.tone})`} strokeWidth="1.2" />
          <text x={col.x + 128} y="118" textAnchor="middle" fontSize="9.2" fontWeight="800" fontFamily="var(--font-mono)" fill="var(--text)">
            {col.result}
          </text>

          <text x={col.x + 128} y="152" textAnchor="middle" fontSize="8.8" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
            {col.example}
          </text>
          <text x={col.x + 128} y="172" textAnchor="middle" fontSize="8.8" fontFamily="var(--font-mono)" fill="var(--text-muted)">
            {col.example2}
          </text>
        </g>
      ))}
    </svg>
  );
}

function AkraBazziDiagramSvg() {
  const vars = [
    { sym: 'aᵢ > 0', desc: 'Count of calls in branch i' },
    { sym: '0 < bᵢ < 1', desc: 'Input shrink fraction (e.g. 1/3, 2/3)' },
    { sym: 'hᵢ(x)', desc: 'Rounding tweak, e.g. ⌊x/3⌋ − x/3' },
    { sym: 'g(u)', desc: 'Combine work at size u (same as f(u))' },
    { sym: 'p', desc: 'Unique exponent solving Σ aᵢ bᵢᵖ = 1' },
  ];

  return (
    <svg
      viewBox="0 0 820 250"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 820, margin: '0 auto' }}
      role="img"
      aria-label="Asymmetric recursion tree for T(n) = T(n/3) + T(2n/3) + n paired with Akra-Bazzi variable definitions, critical exponent p, and continuous integral"
    >
      {/* Left: Skewed tree */}
      <rect x="12" y="10" width="388" height="230" rx="10" fill="var(--bg-elevated)" stroke="var(--warn)" strokeWidth="1.6" />
      <text x="26" y="31" fontSize="10.6" fontWeight="700" fill="var(--warn)">
        A. Unequal Splits: T(n) = T(n/3) + T(2n/3) + n
      </text>

      {/* Edges */}
      <line x1="206" y1="68" x2="114" y2="98" stroke="var(--border-strong)" strokeWidth="1.6" />
      <line x1="206" y1="68" x2="298" y2="98" stroke="var(--border-strong)" strokeWidth="1.6" />
      <line x1="114" y1="122" x2="68" y2="152" stroke="var(--border-strong)" strokeWidth="1.6" />
      <line x1="114" y1="122" x2="160" y2="152" stroke="var(--border-strong)" strokeWidth="1.6" />
      <line x1="298" y1="122" x2="252" y2="152" stroke="var(--border-strong)" strokeWidth="1.6" />
      <line x1="298" y1="122" x2="344" y2="152" stroke="var(--border-strong)" strokeWidth="1.6" />
      <line x1="344" y1="176" x2="372" y2="194" stroke="var(--warn)" strokeWidth="1.5" strokeDasharray="3 3" />

      {/* Root */}
      <rect x="182" y="44" width="48" height="24" rx="6" fill="var(--accent-soft)" stroke="var(--accent)" strokeWidth="1.5" />
      <text x="206" y="60" textAnchor="middle" fontSize="9.8" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
        n
      </text>

      {/* Level 1 */}
      <rect x="88" y="98" width="52" height="24" rx="6" fill="var(--teal-soft)" stroke="var(--teal)" strokeWidth="1.5" />
      <text x="114" y="114" textAnchor="middle" fontSize="9.8" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
        n/3
      </text>
      <rect x="270" y="98" width="56" height="24" rx="6" fill="var(--teal-soft)" stroke="var(--teal)" strokeWidth="1.5" />
      <text x="298" y="114" textAnchor="middle" fontSize="9.8" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
        2n/3
      </text>

      {/* Level 2 */}
      {[
        { x: 68, lbl: 'n/9' },
        { x: 160, lbl: '2n/9' },
        { x: 252, lbl: '2n/9' },
        { x: 344, lbl: '4n/9' },
      ].map((nd) => (
        <g key={`${nd.x}-${nd.lbl}`}>
          <rect x={nd.x - 26} y="152" width="52" height="24" rx="6" fill="var(--purple-soft)" stroke="var(--purple)" strokeWidth="1.5" />
          <text x={nd.x} y="168" textAnchor="middle" fontSize="9.4" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
            {nd.lbl}
          </text>
        </g>
      ))}

      <text x="206" y="206" textAnchor="middle" fontSize="9.2" fontWeight="600" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        Shortest depth: log₃ n  ·  Longest: log₁.₅ n
      </text>
      <text x="206" y="224" textAnchor="middle" fontSize="9.0" fontWeight="700" fill="var(--accent)">
        Every intact level sums to exactly n
      </text>

      {/* Right: Akra-Bazzi Formula + Symbol Key */}
      <rect x="414" y="10" width="394" height="230" rx="10" fill="var(--bg-elevated)" stroke="var(--accent)" strokeWidth="1.6" />
      <text x="430" y="31" fontSize="10.8" fontWeight="700" fill="var(--accent)">
        B. Formula, Variable Key &amp; Worked Example
      </text>

      <rect x="428" y="42" width="366" height="50" rx="7" fill="var(--bg-subtle)" stroke="var(--border)" />
      <text x="442" y="59" fontSize="9.4" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--teal)">
        1. Solve p:  Σᵢ aᵢ · bᵢᵖ = 1
      </text>
      <text x="442" y="75" fontSize="9.2" fontFamily="var(--font-mono)" fill="var(--text)">
        Here: 1·(1/3)ᵖ + 1·(2/3)ᵖ = 1  ⇒  p = 1
      </text>
      <text x="442" y="87" fontSize="8.4" fill="var(--text-muted)">
        Equal splits: a·(1/b)ᵖ = 1 ⇒ p = log_b a
      </text>

      <rect x="428" y="98" width="366" height="48" rx="7" fill="var(--accent-soft)" stroke="var(--accent)" strokeWidth="1.3" />
      <text x="442" y="115" fontSize="9.3" fontWeight="800" fontFamily="var(--font-mono)" fill="var(--text)">
        2. T(n) = Θ(nᵖ · (1 + ∫₁ⁿ [g(u)/u^(p+1)] du))
      </text>
      <text x="442" y="133" fontSize="9.0" fontFamily="var(--font-mono)" fill="var(--accent)">
        g(u)=u, p=1: n·(1 + ∫₁ⁿ 1/u du) = Θ(n log n)
      </text>

      {/* Inline Variable Key */}
      <rect x="428" y="153" width="366" height="78" rx="7" fill="var(--bg-subtle)" stroke="var(--border)" />
      {vars.map((v, idx) => {
        const y = 167 + idx * 14.5;
        return (
          <g key={v.sym}>
            <text x="442" y={y} fontSize="8.8" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--purple)">
              {v.sym}
            </text>
            <text x="518" y={y} fontSize="8.8" fill="var(--text-secondary)">
              — {v.desc}
            </text>
          </g>
        );
      })}
    </svg>
  );
}

const SQRT_RECURRENCE_PYTHON = `import math

def verify_sqrt_recurrence(max_exp=16):
    # T(n) = 2 * T(isqrt(n)) + log2(n)
    # Substitute m = log2(n) => S(m) = 2*S(m/2) + m = Theta(m log m)
    T = {1: 1.0, 2: 1.0}
    rows = []
    for k in range(2, max_exp + 1):
        n = 1 << k
        sub = math.isqrt(n)
        T[n] = 2.0 * T.get(sub, 1.0 + math.log2(max(sub, 2))) + k
        ratio = T[n] / (k * math.log2(k))
        rows.append((n, T[n], round(ratio, 3)))
    return rows`;

export const recursionTreesAndMasterTheoremTopic: Topic = {
  id: 'recursion-trees-master-theorem',
  number: '9.2',
  title: 'Recursion Trees, Substitution Proofs, Master Theorem & Akra–Bazzi',
  summary:
    'Decompose divide-and-conquer recurrences visually via Recursion Trees, prove tight bounds rigorously with Strong Induction Substitution and Inductive Hypothesis (IH) strengthening, classify all three Master Theorem cases (plus non-polynomial gaps and regularity traps), generalize to asymmetric splits with Akra–Bazzi, and explore interactively in RecurrenceTreeMasterLab.',
  status: 'ready',
  sections: [
    {
      id: 'recursion-tree-and-substitution',
      number: '9.2.1',
      title: 'Recursion-Tree Unrolling & Substitution Induction Proofs',
      depth: 'mechanism',
      summary:
        'Use Recursion Trees to conjecture tight asymptotic bounds from geometric row sums, then prove them rigorously by Strong Induction—including Inductive Hypothesis (IH) strengthening and domain-change substitutions.',
      prerequisites: ['Section 9.1.1 (Asymptotic Limits)', 'Chapter 2 (Strong Mathematical Induction)'],
      terms: [
        'Recursion-Tree Method',
        'Substitution Method',
        'Inductive Hypothesis (IH) Strengthening',
        'Domain-Change Substitution',
      ],
      slides: [
        {
          id: 'recursion-tree-concrete-trace',
          title: 'Tracing a Recursion Tree by Hand (n = 8 Example)',
          subtitle: 'Reading every variable—level i, branching factor a, shrink factor b, f(n/bⁱ), and watershed n^(log_b a)—before the general theorem',
          tag: 'Foundations · Concrete Trace',
          fragments: 2,
          takeaway:
            'Every recursion tree simply adds up the work done on each row of calls: for T(n) = 2T(n/2) + n at n = 8, the four levels cost 8, 8, 8, and 8—totalling 32 = 8·(log₂ 8 + 1).',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.8rem' }}>
              <ConcreteRecursionTreeSvg />
              <div className="lab-grid-2">
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box">
                    <div className="panel-box-title">1. Reading T(n) = 2T(n/2) + n Aloud</div>
                    <p style={{ margin: 0, fontSize: '0.82rem', color: 'var(--text-secondary)' }}>
                      To solve an input of size <code>n</code>, spend <code>n</code> units of local work (like merging
                      two sorted halves), then make <strong>a = 2</strong> recursive calls each shrunk by{' '}
                      <strong>b = 2</strong> (size <code>n/2</code>). Stop at the base case <code>T(1) = 1</code>.
                    </p>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--teal-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--teal)' }}>
                      2. Why the Leaf Count Is Called the Watershed
                    </div>
                    <p style={{ margin: 0, fontSize: '0.82rem', color: 'var(--text-secondary)' }}>
                      At <code>n = 8</code>, the tree reaches size <code>1</code> after{' '}
                      <code>log₂ 8 = 3</code> splits, producing <code>2³ = 8</code> leaves. That leaf count{' '}
                      <MathFormula tex="n^{\log_b a}" /> is the <strong>critical watershed</strong>: the Master
                      Theorem simply asks whether root work <MathFormula tex="f(n)" /> beats, ties, or loses to those
                      leaves!
                    </p>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                Before seeing any general formula, trace <MathFormula tex="T(n) = 2T(n/2) + n" /> with base case{' '}
                <MathFormula tex="T(1) = 1" /> on the tiny input <code>n = 8</code>:
              </p>
              <ul>
                <li><strong>Level 0 (root):</strong> 1 call of size 8 → local work <code>8</code>.</li>
                <li><strong>Level 1:</strong> 2 calls of size 4 → local work <code>4 + 4 = 8</code>.</li>
                <li><strong>Level 2:</strong> 4 calls of size 2 → local work <code>2 + 2 + 2 + 2 = 8</code>.</li>
                <li><strong>Level 3 (leaves):</strong> 8 base calls <code>T(1) = 1</code> → work <code>8</code>.</li>
              </ul>
              <p>
                Add the four rows: <code>8 + 8 + 8 + 8 = 32</code>. Notice the pattern for any power of two{' '}
                <MathFormula tex="n" />: there are <MathFormula tex="\log_2 n" /> internal levels plus the leaf level,
                each summing to <MathFormula tex="n" />, giving <MathFormula tex="n(\log_2 n + 1) = \Theta(n \log n)" />.
                Check the right-hand Variable Primer once—those five labels (level <MathFormula tex="i" />,{' '}
                <MathFormula tex="a" />, <MathFormula tex="b" />, <MathFormula tex="f(n/b^i)" />, and{' '}
                <MathFormula tex="n^{\log_b a}" />) power the rest of this topic!
              </p>
            </>
          ),
          terms: ['Recursion-Tree Method'],
        },
        {
          id: 'recursion-tree-geometric-anatomy',
          title: 'Recursion-Tree Unrolling: Level-by-Level Work Accounting',
          subtitle: 'Decomposing T(n) = aT(n/b) + f(n) into branching depth, leaf count n^(log_b a), and geometric row sums',
          tag: 'Mechanism · Recursion Trees',
          fragments: 3,
          takeaway:
            'A recursion tree turns a recurrence into a sum over h = log_b n levels of aⁱ·f(n/bⁱ) plus n^(log_b a) leaves; comparing the row ratio decides whether root, leaves, or all levels dominate.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.8rem' }}>
              <RecursionTreeAnatomySvg />
              <div className="lab-grid-3">
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box">
                    <div className="panel-box-title">1. Per-Level Cost Accounting</div>
                    <p style={{ margin: 0, fontSize: '0.81rem', color: 'var(--text-secondary)' }}>
                      At depth <MathFormula tex="i" /> (<MathFormula tex="0 \le i &lt; \log_b n" />), there are{' '}
                      <MathFormula tex="a^i" /> active calls, each on input size <MathFormula tex="n/b^i" />. Summing
                      across the row yields <MathFormula tex="a^i f(n/b^i)" />.
                    </p>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--purple-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--purple)' }}>
                      2. Why Leaves Equal n^(log_b a)
                    </div>
                    <p style={{ margin: 0, fontSize: '0.81rem', color: 'var(--text-secondary)' }}>
                      Subproblems hit <MathFormula tex="T(1)" /> at depth <MathFormula tex="h = \log_b n" />. The leaf
                      count is{' '}
                      <MathFormula tex="a^{\log_b n} = (b^{\log_b a})^{\log_b n} = (b^{\log_b n})^{\log_b a} = n^{\log_b a}" />
                      !
                    </p>
                  </div>
                </Fragment>
                <Fragment index={3} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--teal-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--teal)' }}>
                      3. Guess First, Prove Second
                    </div>
                    <p style={{ margin: 0, fontSize: '0.81rem', color: 'var(--text-secondary)' }}>
                      Recursion trees drop <MathFormula tex="\lfloor \cdot \rfloor / \lceil \cdot \rceil" /> and assume{' '}
                      <MathFormula tex="n = b^h" />—making them an ideal <em>conjecture</em> tool whose bound you then
                      certify with the Substitution Method.
                    </p>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                Whenever a divide-and-conquer recurrence has non-constant overhead or mixed subproblem sizes (like{' '}
                <MathFormula tex="T(n) = T(n/3) + T(2n/3) + c n" />), drawing 3 levels of the recursion tree
                immediately reveals whether row sums grow, stay constant, or decay geometrically.
              </p>
              <Callout kind="invariant" title="Asymmetric Trees: Bounding Upper vs. Lower Depth">
                In <MathFormula tex="T(n) = T(n/3) + T(2n/3) + n" />, every intact row sums to <MathFormula tex="n" />.
                The longest root-to-leaf path has length <MathFormula tex="\log_{3/2} n" />, giving an immediate upper
                bound <MathFormula tex="O(n \log_{3/2} n) = O(n \log n)" />, while the shortest path of length{' '}
                <MathFormula tex="\log_3 n" /> gives the matching lower bound <MathFormula tex="\Omega(n \log_3 n) = \Omega(n \log n)" />!
              </Callout>
            </>
          ),
          terms: ['Recursion-Tree Method'],
          references: [
            {
              label: 'Introduction to Algorithms (4th ed., §4.3–4.4: Substitution & Recursion-Tree Methods)',
              authors: 'Cormen, T. H., Leiserson, C. E., Rivest, R. L. & Stein, C.',
              venue: 'MIT Press',
              year: 2022,
            },
            {
              label: 'Algorithm Design (§5.1–5.2: Divide and Conquer Recurrences)',
              authors: 'Kleinberg, J. & Tardos, É.',
              venue: 'Pearson',
              year: 2005,
            },
          ],
        },
        {
          id: 'substitution-method-strengthening',
          title: 'Substitution Method: Inductive Hypothesis (IH) Strengthening & Variable Change',
          subtitle: 'Proving T(n) ≤ c·g(n) via Strong Induction—fixing +1 failures and transforming √n recurrences',
          tag: 'Mechanism · Substitution Proofs',
          fragments: 2,
          takeaway:
            'When T(n) ≤ c·g(n) fails by a lower-order term (e.g., +1), subtract a lower-order constant/term from the Inductive Hypothesis (IH) so the recursion doubles the slack and absorbs the extra cost; for non-linear shrinks like √n, substitute m = log₂ n.',
          visual: (
            <div className="lab-grid-2">
              <Fragment index={1} focusMode="highlight">
                <Derivation
                  title="Strengthening the Inductive Hypothesis (IH) for T(n) = 2T(⌊n/2⌋) + 1"
                  revealAllByDefault={false}
                  steps={[
                    {
                      label: 'Naive Guess Fails by +1',
                      tex: 'T(k) \\le c k \\implies T(n) \\le 2c\\lfloor n/2\\rfloor + 1 \\le c n + 1 \\not\\le c n',
                      note: 'Even though cn + 1 = O(n), Strong Induction requires proving the EXACT same formula T(n) ≤ cn!',
                    },
                    {
                      label: 'Strengthen IH by Subtracting d > 0',
                      tex: '\\text{Guess } T(k) \\le c k - d \\quad (\\forall k &lt; n,\\; d \\ge 1)',
                      note: 'Tightening the bound makes the inductive step EASIER because each recursive call contributes −d slack.',
                    },
                    {
                      label: 'Substitute Strengthened Bound',
                      tex: 'T(n) \\le 2(c\\lfloor n/2\\rfloor - d) + 1 \\le c n - 2d + 1 = (c n - d) - (d - 1)',
                      note: 'For any d ≥ 1, −(d − 1) ≤ 0, so T(n) ≤ cn − d holds cleanly!',
                    },
                    {
                      label: 'Verify Base Case (n = 1)',
                      tex: 'T(1) = \\Theta(1) \\le c(1) - d \\iff c \\ge T(1) + d',
                      note: 'Pick d = 1 and c = T(1) + 1. Both base case and inductive step succeed ⇒ T(n) = O(n).',
                    },
                  ]}
                />
              </Fragment>
              <Fragment index={2} focusMode="highlight">
                <CodeWalkthrough
                  title="Domain-Change Trick: T(n) = 2T(⌊√n⌋) + log₂ n"
                  filename="sqrt_domain_transform.py"
                  language="python"
                  code={SQRT_RECURRENCE_PYTHON}
                  steps={[
                    {
                      title: 'Non-Linear Input Shrink (√n)',
                      lines: [1, 2, 3, 4, 5],
                      tag: 'Variable Change',
                      explanation:
                        'Master Theorem does not apply to √n directly. Setting n = 2ᵐ (so m = log₂ n and √n = 2^(m/2)) transforms S(m) = T(2ᵐ) into S(m) = 2S(m/2) + m!',
                    },
                    {
                      title: 'Map Back to Original Domain',
                      lines: [6, 7, 8, 9, 10, 11, 12, 13],
                      tag: 'Θ(log n · log log n)',
                      explanation:
                        'Since S(m) = Θ(m log m), substituting m = log₂ n yields T(n) = Θ(log n · log log n)—a ratio T(n)/(m log m) that stabilizes to a positive constant.',
                    },
                  ]}
                />
              </Fragment>
            </div>
          ),
          notes: (
            <>
              <p>
                A notorious mistake in Substitution proofs is proving <MathFormula tex="T(n) \le c n + O(1)" /> and
                declaring “that’s still <MathFormula tex="O(n)" />!” Inside an induction proof, constants cannot silently
                drift upward from <MathFormula tex="c" /> to <MathFormula tex="c + 1/n" /> at every level—otherwise the
                constant blows up across <MathFormula tex="\log n" /> levels (or <MathFormula tex="n" /> levels!).
              </p>
              <Callout kind="pitfall" title="Never Change the Constant Mid-Induction">
                For <MathFormula tex="T(n) = T(n-1) + 1" />, guessing <MathFormula tex="T(n) \le c n" /> works with{' '}
                <MathFormula tex="c \ge 1" />; yet if someone proves <MathFormula tex="T(n) \le c n + 1" /> for{' '}
                <MathFormula tex="T(n) = 2T(n/2) + 1" /> without subtracting <MathFormula tex="d" />, they have failed to
                close the induction. Always check exact inequality: LHS <MathFormula tex="\le" /> exact IH expression!
              </Callout>
            </>
          ),
          terms: [
            'Substitution Method',
            'Inductive Hypothesis (IH) Strengthening',
            'Domain-Change Substitution',
          ],
          references: [
            {
              label: 'Introduction to Algorithms (4th ed., §4.3: The Substitution Method for Solving Recurrences)',
              authors: 'Cormen, T. H., Leiserson, C. E., Rivest, R. L. & Stein, C.',
              venue: 'MIT Press',
              year: 2022,
            },
          ],
        },
        {
          id: 'check-substitution-strengthening',
          title: 'Diagnostic Check: Inductive Hypothesis (IH) Strengthening',
          subtitle: 'Predict → Observe → Explain on exact substitution inequalities',
          tag: 'Retrieval Check · Section 9.2.1',
          fragments: 0,
          takeaway:
            'Strengthening an Inductive Hypothesis (IH) by subtracting a lower-order term gives two copies of −d in recursive calls, cancelling positive +O(1) additive slack.',
          visual: (
            <CheckQuestion
              scenario="You want to prove T(n) = 2T(⌊n/2⌋) + 1 satisfies T(n) = O(n) via Strong Induction. Trying the naive Inductive Hypothesis (IH) T(k) ≤ c·k yields T(n) ≤ 2c⌊n/2⌋ + 1 ≤ c·n + 1, which fails to establish T(n) ≤ c·n."
              prompt="Which Inductive Hypothesis (IH) modification closes the proof rigorously while still proving T(n) = O(n)?"
              options={[
                {
                  id: 'a',
                  label: 'Strengthen the IH to T(k) ≤ c·k − d (with d ≥ 1), giving T(n) ≤ c·n − 2d + 1 ≤ c·n − d',
                  detail: 'Branching factor 2 turns −d into −2d, absorbing the +1 overhead and leaving ≤ c·n − d.',
                },
                {
                  id: 'b',
                  label: 'Weaken the IH to T(k) ≤ c·k + 1 so the +1 matches the recurrence',
                  detail: 'Substituting T(k) ≤ c·k + 1 gives 2(c⌊n/2⌋ + 1) + 1 = c·n + 3, making the excess worse!',
                },
                {
                  id: 'c',
                  label: 'Upgrade the target to T(k) ≤ c·k² because O(n) cannot absorb a +1 additive term',
                  detail: 'Even though c·k² succeeds, it proves a loose O(n²) bound instead of the true tight O(n) bound.',
                },
                {
                  id: 'd',
                  label: 'Ignore the +1 inside the inductive step because +1 is O(1) asymptotically',
                  detail: 'Dropping +1 invalidates the exact inequality required by Strong Induction.',
                },
              ]}
              correctId="a"
              explanation="Subtracting a positive constant d ≥ 1 turns the inductive bound into T(k) ≤ c·k − d. Substituting into 2T(⌊n/2⌋) + 1 gives 2(c⌊n/2⌋ − d) + 1 ≤ c·n − 2d + 1 = (c·n − d) − (d − 1) ≤ c·n − d. Choosing c ≥ T(1) + d handles the base case, rigorously proving T(n) = O(n)."
            />
          ),
          notes: (
            <p>
              Notice why option <strong>B</strong> backfires: adding a positive constant <MathFormula tex="+1" /> gets
              multiplied by <MathFormula tex="2" /> at every level, blowing up to <MathFormula tex="+3, +7, \dots" />!
              Only <em>subtracting</em> a lower-order term works when branching factor <MathFormula tex="a \ge 2" />.
            </p>
          ),
        },
      ],
    },
    {
      id: 'master-theorem-cases-and-traps',
      number: '9.2.2',
      title: 'The Master Theorem: Three Cases, Polylog Extensions & Boundary Traps',
      depth: 'internals',
      summary:
        'Apply the Master Theorem watershed test n^(log_b a) vs. f(n) across all three cases (including polylogarithmic Case 2 and the Case 3 regularity condition), and resolve non-polynomial gaps such as n / log n.',
      prerequisites: ['Section 9.2.1 (Recursion Trees & Substitution)'],
      terms: [
        'Master Theorem',
        'Critical Watershed Exponent',
        'Regularity Condition',
        'Non-Polynomial Gap',
      ],
      slides: [
        {
          id: 'master-theorem-watershed-three-cases',
          title: 'Master Theorem: Comparing f(n) Against the Critical Watershed n^(log_b a)',
          subtitle: 'Classifying leaf-heavy (Case 1), balanced polylog (Case 2), and root-heavy (Case 3) divide-and-conquer recurrences',
          tag: 'Internals · Master Theorem',
          fragments: 4,
          takeaway:
            'Every standard divide-and-conquer recurrence T(n) = aT(n/b) + f(n) pits its root cost f(n) against the leaf count watershed n^(log_b a): whichever grows faster by a polynomial factor n^ε wins, and a tie multiplies by an extra log n factor.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.8rem' }}>
              <MasterTheoremCasesSvg />
              <div className="lab-grid-3">
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--purple-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--purple)' }}>
                      Case 1: Polynomial Gap Below
                    </div>
                    <p style={{ margin: 0, fontSize: '0.81rem', color: 'var(--text-secondary)' }}>
                      If <MathFormula tex="f(n) = O(n^{\log_b a - \varepsilon})" /> for some{' '}
                      <MathFormula tex="\varepsilon &gt; 0" />, leaves crush the root. Example: Strassen’s matrix
                      multiplication <MathFormula tex="T(n) = 7T(n/2) + \Theta(n^2)" /> has{' '}
                      <MathFormula tex="n^{\log_2 7} \approx n^{2.807}" />, beating <MathFormula tex="n^2" /> by{' '}
                      <MathFormula tex="\varepsilon \approx 0.8" />.
                    </p>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box">
                    <div className="panel-box-title">Case 2: Watershed + Polylog (k ≥ 0)</div>
                    <p style={{ margin: 0, fontSize: '0.81rem', color: 'var(--text-secondary)' }}>
                      If <MathFormula tex="f(n) = \Theta(n^{\log_b a} \log^k n)" /> with <MathFormula tex="k \ge 0" />,
                      summing <MathFormula tex="\sum_{i=0}^{\log_b n} (\log_b n - i)^k" /> adds one more log factor:{' '}
                      <MathFormula tex="T(n) = \Theta(n^{\log_b a} \log^{k+1} n)" />.
                    </p>
                  </div>
                </Fragment>
                <Fragment index={3} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--ok-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--ok)' }}>
                      Case 3: Root + Regularity Condition
                    </div>
                    <p style={{ margin: 0, fontSize: '0.81rem', color: 'var(--text-secondary)' }}>
                      Requires BOTH <MathFormula tex="f(n) = \Omega(n^{\log_b a + \varepsilon})" /> AND the{' '}
                      <strong>regularity condition</strong> <MathFormula tex="a f(n/b) \le c f(n)" /> for some{' '}
                      <MathFormula tex="c &lt; 1" /> and large <MathFormula tex="n" />, ensuring row costs shrink
                      geometrically!
                    </p>
                  </div>
                </Fragment>
              </div>
              <Fragment index={4}>
                <Callout kind="production" title="Strassen O(n^2.807) vs. Cache-Tiled &amp; Tensor-Core GEMM O(n^3)">
                  Although Strassen’s <MathFormula tex="7T(n/2) + \Theta(n^2) = \Theta(n^{2.807})" /> beats naive{' '}
                  <MathFormula tex="O(n^3)" /> asymptotically, production Basic Linear Algebra Subprograms (BLAS) and{' '}
                  <code>cuBLAS</code> run <MathFormula tex="O(n^3)" /> cache-tiled and Tensor-Core General Matrix
                  Multiply (GEMM) for practical sizes: Strassen’s extra temporary submatrices thrash L1/L2 caches, lose
                  fused multiply-add (FMA) / Tensor-Core pipeline saturation, and amplify floating-point rounding until{' '}
                  <MathFormula tex="n \gg 10^4" />—measurable directly via <code>perf stat</code> or NVIDIA{' '}
                  <code>ncu</code>.
                </Callout>
              </Fragment>
            </div>
          ),
          notes: (
            <>
              <p>
                Notice how Binary Search <MathFormula tex="T(n) = T(n/2) + \Theta(1)" /> fits Case 2 with{' '}
                <MathFormula tex="a = 1, b = 2 \implies n^{\log_2 1} = n^0 = 1" /> and <MathFormula tex="k = 0" />,
                giving <MathFormula tex="\Theta(1 \cdot \log^1 n) = \Theta(\log n)" />. Don’t mistake{' '}
                <MathFormula tex="f(n) = 1" /> for Case 1 just because <MathFormula tex="1" /> is small!
              </p>
              <Callout kind="invariant" title="Do Floors & Ceilings Break the Master Theorem?">
                In real algorithms like Merge Sort, subproblem sizes are <MathFormula tex="\lfloor n/2 \rfloor" /> and{' '}
                <MathFormula tex="\lceil n/2 \rceil" />. Because <MathFormula tex="b &gt; 1" /> and{' '}
                <MathFormula tex="f(n)" /> is polynomially smooth, floors/ceilings shift subproblem sizes by at most{' '}
                <MathFormula tex="+1" /> per level—which preserves all three Master Theorem bounds asymptotically.
              </Callout>
            </>
          ),
          terms: ['Master Theorem', 'Critical Watershed Exponent', 'Regularity Condition'],
          references: [
            {
              label: 'A General Method for Solving Divide-and-Conquer Recurrences',
              authors: 'Bentley, J. L., Haken, D. & Saxe, J. B.',
              venue: 'ACM SIGACT News, 12(3), pp. 36–44',
              year: 1980,
            },
            {
              label: 'Introduction to Algorithms (4th ed., §4.5: The Master Method)',
              authors: 'Cormen, T. H., Leiserson, C. E., Rivest, R. L. & Stein, C.',
              venue: 'MIT Press',
              year: 2022,
            },
          ],
        },
        {
          id: 'master-theorem-gaps-and-regularity-failures',
          title: 'Boundary Traps: Non-Polynomial Gaps (n / log n) & Regularity Failures',
          subtitle: 'Recognizing when the classic 3-case Master Theorem falls silent and falling back to harmonic level sums',
          tag: 'Internals · Edge Cases & Gaps',
          fragments: 2,
          takeaway:
            'The Master Theorem leaves gaps between Cases 1 and 2 (sub-polynomial ratios like 1/log n) and between Cases 2 and 3 (or when f(n) oscillates and violates regularity); unrolling the recursion tree resolves them directly.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.8rem' }}>
              <Fragment index={1} focusMode="highlight">
                <Derivation
                  title="Resolving a Non-Polynomial Gap: T(n) = 2T(n/2) + n / log₂ n"
                  revealAllByDefault={false}
                  steps={[
                    {
                      label: 'Check Watershed n^(log₂ 2) = n',
                      tex: '\\frac{f(n)}{n^{\\log_2 2}} = \\frac{n / \\log_2 n}{n} = \\frac{1}{\\log_2 n} \\to 0',
                      note: 'Since ratio → 0, neither Case 2 (k ≥ 0) nor Case 3 applies.',
                    },
                    {
                      label: 'Check Case 1 Polynomial Gap',
                      tex: '\\frac{n / \\log_2 n}{n^{1 - \\varepsilon}} = \\frac{n^\\varepsilon}{\\log_2 n} \\to \\infty \\quad (\\forall \\varepsilon &gt; 0)',
                      note: 'f(n) is NOT polynomially smaller than n! Thus Case 1 ALSO fails—it sits in the non-polynomial gap.',
                    },
                    {
                      label: 'Unroll the Recursion Tree Directly',
                      tex: 'T(n) = \\sum_{i=0}^{\\log_2 n - 1} 2^i \\cdot \\frac{n / 2^i}{\\log_2(n / 2^i)} + \\Theta(n) = n \\sum_{i=0}^{\\log_2 n - 1} \\frac{1}{\\log_2 n - i}',
                      note: 'Notice 2ⁱ cancels cleanly in the numerator, leaving reciprocal level depths!',
                    },
                    {
                      label: 'Harmonic Series Verdict',
                      tex: 'T(n) = n \\sum_{j=1}^{\\log_2 n} \\frac{1}{j} = n \\cdot H_{\\log_2 n} = \\Theta(n \\log \\log n)',
                      note: 'Matches the extended k = −1 Master Case (harmonic sum of level costs).',
                    },
                  ]}
                />
              </Fragment>

              <Fragment index={2} focusMode="highlight">
                <div className="lab-grid-2">
                  <div className="panel-box" style={{ borderColor: 'var(--warn-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--warn)' }}>
                      Why Regularity Matters in Case 3
                    </div>
                    <p style={{ margin: 0, fontSize: '0.81rem', color: 'var(--text-secondary)' }}>
                      Consider <MathFormula tex="T(n) = T(n/2) + n(2 - \cos n)" />. Clearly{' '}
                      <MathFormula tex="f(n) = \Theta(n) = \Omega(n^{0 + 1})" /> beats the watershed{' '}
                      <MathFormula tex="n^{\log_2 1} = 1" />, yet <MathFormula tex="f(n/2) &gt; c f(n)" /> fails for
                      arbitrarily large <MathFormula tex="n" /> when <MathFormula tex="\cos n \approx 1" /> while{' '}
                      <MathFormula tex="\cos(n/2) \approx -1" />!
                    </p>
                  </div>
                  <div className="panel-box" style={{ borderColor: 'var(--teal-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--teal)' }}>
                      Full Negative-k Polylog Spectrum
                    </div>
                    <p style={{ margin: 0, fontSize: '0.81rem', color: 'var(--text-secondary)' }}>
                      For <MathFormula tex="f(n) = \Theta(n^{\log_b a} \log^k n)" />:{' '}
                      <MathFormula tex="k &gt; -1 \implies \Theta(n^{\log_b a}\log^{k+1} n)" />;{' '}
                      <MathFormula tex="k = -1 \implies \Theta(n^{\log_b a}\log \log n)" />;{' '}
                      <MathFormula tex="k &lt; -1 \implies \Theta(n^{\log_b a})" /> (since{' '}
                      <MathFormula tex="\sum j^k" /> converges!).
                    </p>
                  </div>
                </div>
              </Fragment>
            </div>
          ),
          notes: (
            <>
              <p>
                First, what is <MathFormula tex="H_{\log_2 n}" />? The <MathFormula tex="m" />-th{' '}
                <strong>harmonic number</strong> is simply the sum of reciprocals{' '}
                <MathFormula tex="H_m = 1 + \frac{1}{2} + \frac{1}{3} + \dots + \frac{1}{m}" />, which grows like{' '}
                <MathFormula tex="\ln m = \Theta(\log m)" />. Plugging in <MathFormula tex="m = \log_2 n" /> turns{' '}
                <MathFormula tex="n \cdot H_{\log_2 n}" /> into <MathFormula tex="\Theta(n \log \log n)" />!
              </p>
              <p>
                Now verify the regularity failure on <MathFormula tex="T(n) = T(n/2) + n(2 - \cos n)" /> concretely:
                whenever <MathFormula tex="n/2" /> lands near an odd multiple of <MathFormula tex="\pi" /> (so{' '}
                <MathFormula tex="\cos(n/2) \approx -1" />), double the angle <MathFormula tex="n" /> lands near an
                even multiple of <MathFormula tex="\pi" /> (<MathFormula tex="\cos n \approx +1" />). Then{' '}
                <MathFormula tex="f(n/2) \approx \frac{n}{2}(3) = 1.5n" /> while <MathFormula tex="f(n) \approx n" />,
                so <MathFormula tex="f(n/2)/f(n) \approx 1.5 &gt; 1" />—impossible to cap below any{' '}
                <MathFormula tex="c &lt; 1" />!
              </p>
              <p>
                Notice how clean the negative-<MathFormula tex="k" /> picture is once you think of the recursion tree
                sum <MathFormula tex="n^{\log_b a} \sum_{j=1}^{\log_b n} j^k" />:
              </p>
              <ul>
                <li>
                  If <MathFormula tex="k &gt; -1" />, the integral <MathFormula tex="\int x^k dx" /> yields{' '}
                  <MathFormula tex="\Theta((\log n)^{k+1})" />.
                </li>
                <li>
                  If <MathFormula tex="k = -1" />, it is the Harmonic series{' '}
                  <MathFormula tex="H_{\log n} = \Theta(\log \log n)" />.
                </li>
                <li>
                  If <MathFormula tex="k &lt; -1" /> (e.g. <MathFormula tex="n / \log^2 n" />), the{' '}
                  <MathFormula tex="p" />-series <MathFormula tex="\sum j^{-2}" /> converges to a constant, so leaves{' '}
                  <MathFormula tex="\Theta(n^{\log_b a})" /> win!
                </li>
              </ul>
            </>
          ),
          terms: ['Non-Polynomial Gap', 'Regularity Condition'],
          references: [
            {
              label: 'Introduction to Algorithms (4th ed., §4.5–4.6: Proof of the Continuous Master Theorem)',
              authors: 'Cormen, T. H., Leiserson, C. E., Rivest, R. L. & Stein, C.',
              venue: 'MIT Press',
              year: 2022,
            },
          ],
        },
        {
          id: 'check-master-theorem-gaps',
          title: 'Diagnostic Check: Master Theorem Cases & Non-Polynomial Gaps',
          subtitle: 'Predict → Observe → Explain on boundary recurrences',
          tag: 'Retrieval Check · Section 9.2.2',
          fragments: 0,
          takeaway:
            'Always verify a true polynomial factor n^ε between f(n) and n^(log_b a) before applying Case 1 or Case 3; sub-polynomial factors like 1/log n fall outside the classic 3 cases.',
          visual: (
            <CheckQuestion
              scenario="Consider the recurrence T(n) = 2T(n/2) + n / log₂ n (for n ≥ 4, with T(n) = Θ(1) for n < 4). Its critical watershed is n^(log₂ 2) = n."
              prompt="Why do the classic 3 cases of the Master Theorem fail to classify this recurrence, and what is its tight asymptotic bound?"
              options={[
                {
                  id: 'a',
                  label: 'Case 1 applies with ε = 0.01 (polynomial gap holds), yielding T(n) = Θ(n)',
                  detail: 'Wrongly assumes 1/log₂ n shrinks at least as fast as n^(−0.01).',
                },
                {
                  id: 'b',
                  label: 'Case 2 applies with k = 1 (watershed tie holds), yielding T(n) = Θ(n log² n)',
                  detail: 'Confuses division by log₂ n (k = −1) with multiplication by log₂ n (k = +1).',
                },
                {
                  id: 'c',
                  label: 'Case 3 applies with regularity (f(n) dominates), yielding T(n) = Θ(n / log n)',
                  detail: 'f(n) = n / log₂ n is asymptotically smaller than the watershed n, not larger.',
                },
                {
                  id: 'd',
                  label: 'No n^(−ε) gap exists so all 3 cases fail; level sums yield Θ(n log log n)',
                  detail: 'Each level i contributes n / (log₂ n − i), summing to n · H_{log₂ n} = Θ(n log log n).',
                },
              ]}
              correctId="d"
              explanation="Because (n / log₂ n) / n^(1 − ε) = n^ε / log₂ n → ∞ for every ε > 0, there is no polynomial gap, ruling out Case 1. Since 1/log₂ n → 0, Case 2 (with k ≥ 0) and Case 3 also fail. Summing the recursion tree levels yields n · Σ_{j=1..log₂ n} (1/j) = Θ(n log log n)."
            />
          ),
          notes: (
            <p>
              Keep in mind that if the extra factor were <MathFormula tex="n / \log^2 n" /> instead of{' '}
              <MathFormula tex="n / \log n" />, the sum <MathFormula tex="n \sum 1/j^2" /> would converge to{' '}
              <MathFormula tex="\Theta(n)" />—still failing classic 3-case Master Theorem, yet resolved in one line by the
              recursion tree or Akra–Bazzi integral!
            </p>
          ),
        },
      ],
    },
    {
      id: 'akra-bazzi-and-interactive-lab',
      number: '9.2.3',
      title: 'Akra–Bazzi Integral Intuition & Interactive Recursion-Tree Lab',
      depth: 'sota',
      summary:
        'Unify equal-split Master cases, non-polynomial gaps, and unequal multi-branch recurrences via the Akra–Bazzi critical exponent and integral, then experiment step-by-step in RecurrenceTreeMasterLab.',
      prerequisites: ['Section 9.2.2 (Master Theorem)', 'Basic Single-Variable Definite Integrals'],
      terms: [
        'Akra–Bazzi Theorem',
        'Critical Exponent Equation',
        'Blum–Floyd–Pratt–Rivest–Tarjan (BFPRT) Median-of-Medians',
      ],
      slides: [
        {
          id: 'akra-bazzi-generalized-recurrences',
          title: 'Akra–Bazzi Theorem: Asymmetric Splits & Continuous Integral Accounting',
          subtitle: 'Solving unequal recurrences T(n) = Σ aᵢ T(bᵢ n + hᵢ(n)) + f(n) via Σ aᵢ bᵢᵖ = 1 and ∫₁ⁿ f(u)/u^(p+1) du',
          tag: 'State of the Art · Akra–Bazzi',
          fragments: 4,
          takeaway:
            'Akra–Bazzi generalizes the Master Theorem to unequal splits and non-polynomial f(n): solve Σ aᵢ bᵢᵖ = 1 for the critical exponent p, then integrate f(u)/u^(p+1) from 1 to n to sum every tree level continuously.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.8rem' }}>
              <AkraBazziDiagramSvg />
              <div className="lab-grid-3">
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box">
                    <div className="panel-box-title">1. Critical Exponent Σ aᵢ bᵢᵖ = 1</div>
                    <p style={{ margin: 0, fontSize: '0.81rem', color: 'var(--text-secondary)' }}>
                      For <MathFormula tex="T(n) = \sum_{i=1}^k a_i T(b_i n + h_i(n)) + f(n)" /> (with{' '}
                      <MathFormula tex="a_i &gt; 0" />, <MathFormula tex="0 &lt; b_i &lt; 1" />), the unique real{' '}
                      <MathFormula tex="p" /> solving <MathFormula tex="\sum a_i b_i^p = 1" /> balances the leaf
                      frontier weight <MathFormula tex="\Theta(n^p)" />.
                    </p>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--accent-border)' }}>
                    <div className="panel-box-title">2. Why ∫₁ⁿ f(u) / u^(p+1) du Works</div>
                    <p style={{ margin: 0, fontSize: '0.81rem', color: 'var(--text-secondary)' }}>
                      With substitution <MathFormula tex="u = n / b^x" />, <MathFormula tex="du/u = -\ln b\,dx" />.
                      Thus <MathFormula tex="n^p \int_1^n \frac{f(u)}{u^{p+1}}\,du" /> is literally the continuous sum
                      of level costs <MathFormula tex="(n/u)^p f(u)" />—unifying Master Cases 1–3 AND{' '}
                      <MathFormula tex="n / \log n" />!
                    </p>
                  </div>
                </Fragment>
                <Fragment index={3} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--ok-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--ok)' }}>
                      3. Median-of-Medians (BFPRT) Selection
                    </div>
                    <p style={{ margin: 0, fontSize: '0.81rem', color: 'var(--text-secondary)' }}>
                      The deterministic <strong>Blum–Floyd–Pratt–Rivest–Tarjan (BFPRT)</strong> algorithm satisfies{' '}
                      <MathFormula tex="T(n) = T(\lfloor n/5 \rfloor) + T(\lceil 7n/10 \rceil) + c n" />. Since{' '}
                      <MathFormula tex="1/5 + 7/10 = 0.9 &lt; 1" />, we get <MathFormula tex="p &lt; 1" /> and{' '}
                      <MathFormula tex="\int_1^n u^{-p}\,du = \Theta(n^{1-p})" />, proving{' '}
                      <MathFormula tex="T(n) = \Theta(n)" />!
                    </p>
                  </div>
                </Fragment>
              </div>
              <Fragment index={4}>
                <Callout kind="production" title="Parallel Fork-Join Work/Span (T₁, T∞) &amp; Brent’s Theorem">
                  On multi-core systems (Rayon, Cilk, OpenMP), divide-and-conquer obeys two recurrences simultaneously:
                  total <strong>Work</strong> <MathFormula tex="T_1(n) = \sum a_i T_1(b_i n) + f(n)" /> and critical-path{' '}
                  <strong>Span</strong> <MathFormula tex="T_\infty(n) = \max_i T_\infty(b_i n) + f_\infty(n)" />. By
                  Brent’s Theorem, <MathFormula tex="p" />-core runtime satisfies{' '}
                  <MathFormula tex="T_p \le T_1 / p + T_\infty" />, while parallelism <MathFormula tex="T_1 / T_\infty" />{' '}
                  caps useful cores! Setting a sequential cutoff where task-spawn overhead exceeds{' '}
                  <MathFormula tex="f(n)" /> avoids scheduler thrashing (verify scaling with <code>hyperfine</code> and{' '}
                  <code>perf stat</code>).
                </Callout>
              </Fragment>
            </div>
          ),
          notes: (
            <>
              <p>
                <strong>Notation note:</strong> In Akra–Bazzi, <MathFormula tex="b_i \in (0, 1)" /> is the{' '}
                <em>fraction</em> kept (like <MathFormula tex="1/3" /> and <MathFormula tex="2/3" />), whereas in the
                Master Theorem <MathFormula tex="b &gt; 1" /> was the <em>divisor</em> in <MathFormula tex="n/b" />.
                The non-recursive work term is written <MathFormula tex="g(u)" /> in the standard statement of the
                theorem and plays the exact same role as <MathFormula tex="f(u)" />. The tiny perturbation{' '}
                <MathFormula tex="h_i(x)" /> absorbs rounding like <MathFormula tex="\lfloor x/3 \rfloor - x/3" />.
              </p>
              <p>
                Verify the worked asymmetric example <MathFormula tex="T(n) = T(n/3) + T(2n/3) + n" />: set{' '}
                <MathFormula tex="a_1 = 1, b_1 = 1/3, a_2 = 1, b_2 = 2/3, g(u) = u" />. Since{' '}
                <MathFormula tex="(1/3)^1 + (2/3)^1 = 1" />, the unique critical exponent is <MathFormula tex="p = 1" />.
                Plug into the integral:
              </p>
              <p>
                <MathFormula
                  tex="n^1\!\left(1 + \int_1^n \frac{u}{u^2}\,du\right) = n\bigl(1 + \ln n\bigr) = \Theta(n \log n)."
                />
              </p>
              <p>
                And verify how Akra–Bazzi also resolves the earlier Master gap{' '}
                <MathFormula tex="T(n) = 2T(n/2) + n/\log n" />: <MathFormula tex="2(1/2)^p = 1 \implies p = 1" />, and{' '}
                <MathFormula
                  tex="n^1 \left(1 + \int_2^n \frac{u / \ln u}{u^2}\,du\right) = n\left(1 + \int_2^n \frac{du}{u \ln u}\right) = n(1 + \ln \ln n - \ln \ln 2) = \Theta(n \log \log n)."
                />
              </p>
              <Callout kind="research" title="Polynomial-Growth Condition &amp; Floor Perturbations">
                Akra and Bazzi (1998) proved the integral formula holds whenever{' '}
                <MathFormula tex="|h_i(n)| = O(n / \log^2 n)" /> (easily covering all floors, ceilings, and constant
                offsets like <MathFormula tex="+6" />) and <MathFormula tex="g(n)" /> satisfies a mild polynomial-growth
                condition (<MathFormula tex="g(x) = \Theta(g(u))" /> for <MathFormula tex="u \in [b_i x, x]" />).
              </Callout>
            </>
          ),
          terms: [
            'Akra–Bazzi Theorem',
            'Critical Exponent Equation',
            'Blum–Floyd–Pratt–Rivest–Tarjan (BFPRT) Median-of-Medians',
          ],
          references: [
            {
              label: 'On the Solution of Linear Recurrence Equations',
              authors: 'Akra, M. & Bazzi, L.',
              venue: 'Computational Optimization and Applications, 10(2), pp. 195–210',
              year: 1998,
            },
            {
              label: 'Notes on Better Master Theorems for Divide-and-Conquer Recurrences',
              authors: 'Leighton, T.',
              venue: 'MIT 6.046 Lecture Notes',
              year: 1996,
            },
            {
              label: 'Time Bounds for Selection (Median-of-Medians BFPRT)',
              authors: 'Blum, M., Floyd, R. W., Pratt, V., Rivest, R. L. & Tarjan, R. E.',
              venue: 'Journal of Computer and System Sciences, 7(4), pp. 448–461',
              year: 1973,
            },
          ],
        },
        {
          id: 'recurrence-tree-master-lab',
          title: 'Interactive Lab: Recursion-Tree, Master Theorem & Akra–Bazzi Explorer',
          subtitle: 'Predict–Observe–Explain (POE) explorer starting at Step 0 across balanced, leaf-heavy, root-heavy, and unequal splits',
          tag: 'Interactive Lab · Section 9.2.3',
          fragments: 0,
          takeaway:
            'Unrolling just three tree levels reveals the geometric row ratio a/b^d (or Akra–Bazzi critical exponent p) that determines whether leaves, levels, or root dominate T(n).',
          visual: <RecurrenceTreeMasterLab />,
          notes: (
            <>
              <p>
                Walk through all four presets at Step 0 first—make your prediction before unrolling child levels:
              </p>
              <ol>
                <li>
                  <strong>Balanced (Case 2):</strong> <MathFormula tex="2T(n/2) + n" /> keeps every level sum fixed at{' '}
                  <MathFormula tex="n" />, accumulating <MathFormula tex="\Theta(n \log n)" />.
                </li>
                <li>
                  <strong>Karatsuba Leaves (Case 1):</strong> <MathFormula tex="3T(n/2) + n" /> grows by{' '}
                  <MathFormula tex="1.5\times" /> per level, concentrating cost in{' '}
                  <MathFormula tex="n^{\log_2 3} \approx n^{1.585}" /> leaves.
                </li>
                <li>
                  <strong>Root-Heavy (Case 3):</strong> <MathFormula tex="2T(n/4) + n" /> decays by{' '}
                  <MathFormula tex="0.5\times" /> per level and satisfies regularity{' '}
                  <MathFormula tex="2(n/4) \le \frac{1}{2}n" />, yielding <MathFormula tex="\Theta(n)" />.
                </li>
                <li>
                  <strong>Asymmetric Split (Akra–Bazzi):</strong> <MathFormula tex="T(n/3) + T(2n/3) + n" /> breaks the
                  Master Theorem’s equal-split assumption, yet Akra–Bazzi solves{' '}
                  <MathFormula tex="(1/3)^p + (2/3)^p = 1 \implies p = 1" /> and integrates{' '}
                  <MathFormula tex="u/u^2" /> to <MathFormula tex="\Theta(n \log n)" />.
                </li>
              </ol>
            </>
          ),
        },
        {
          id: 'check-akra-bazzi-selection',
          title: 'Diagnostic Check: Akra–Bazzi Exponent & Asymmetric Recurrences',
          subtitle: 'Predict → Observe → Explain on unequal divide-and-conquer splits',
          tag: 'Retrieval Check · Section 9.2.3',
          fragments: 0,
          takeaway:
            'Whenever the branching fractions Σ aᵢ bᵢ at p = 1 sum strictly below 1, the critical exponent p is strictly less than 1 and linear root work f(n) = Θ(n) dominates the entire recursion.',
          visual: (
            <CheckQuestion
              scenario="The deterministic Blum–Floyd–Pratt–Rivest–Tarjan (BFPRT) Median-of-Medians selection algorithm satisfies T(n) = T(⌊n/5⌋) + T(⌈7n/10⌉) + c·n, where b₁ = 1/5, b₂ = 7/10, and f(n) = Θ(n)."
              prompt="What does the Akra–Bazzi critical exponent test (1/5)^p + (7/10)^p = 1 imply for p and the tight bound T(n)?"
              options={[
                {
                  id: 'a',
                  label: 'Forces p > 1, so leaf frontier n^p dominates and T(n) = Θ(n^p)',
                  detail: 'Misreads the direction of the monotonic function (1/5)^p + (7/10)^p.',
                },
                {
                  id: 'b',
                  label: 'Forces 0 < p < 1 (sum is 0.9 < 1), so integral gives T(n) = Θ(n)',
                  detail: 'Integrating u / u^(p+1) = u^(−p) yields n^p · Θ(n^(1−p)) = Θ(n), proving worst-case linear-time selection!',
                },
                {
                  id: 'c',
                  label: 'Forces p = 1 (linear subproblems), so integral gives T(n) = Θ(n log n)',
                  detail: 'p = 1 only happens when b₁ + b₂ = 1 (like 1/3 + 2/3 = 1), whereas 1/5 + 7/10 = 0.9 < 1.',
                },
                {
                  id: 'd',
                  label: 'Akra–Bazzi fails because 1/5 + 7/10 ≠ 1 violates split conservation',
                  detail: 'Akra–Bazzi does NOT require b₁ + b₂ = 1; solving Σ aᵢ bᵢ^p = 1 handles arbitrary fractions in (0, 1).',
                },
              ]}
              correctId="b"
              explanation="Let g(p) = (1/5)^p + (7/10)^p. Because both bases are in (0, 1), g(p) strictly decreases with p: g(0) = 2 > 1 and g(1) = 0.9 < 1, so the unique root satisfies 0 < p < 1 (specifically p ≈ 0.839). Then n^p (1 + ∫₁ⁿ u / u^(p+1) du) = n^p (1 + [u^(1−p)/(1−p)]₁ⁿ) = Θ(n^p · n^(1−p)) = Θ(n)."
            />
          ),
          notes: (
            <p>
              Notice how intuitive that is: <MathFormula tex="1/5 + 7/10 = 9/10" /> means every level of the recursion
              sheds at least <MathFormula tex="10\%" /> of the remaining elements! A geometric series{' '}
              <MathFormula tex="n(1 + 0.9 + 0.9^2 + \dots) \le 10n" /> is guaranteed to stay <MathFormula tex="\Theta(n)" />.
            </p>
          ),
        },
      ],
    },
  ],
};
