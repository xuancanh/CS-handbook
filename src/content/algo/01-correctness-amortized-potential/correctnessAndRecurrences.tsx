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

function FindMaxTraceSvg() {
  const steps = [
    { iter: 'Before', i: 'i = 1', seen: '[3]', best: 'max = 3', left: 'V = 3', tone: 'accent' as const },
    { iter: 'Step 1', i: 'i = 2', seen: '[3, 7]', best: 'max = 7', left: 'V = 2', tone: 'purple' as const },
    { iter: 'Step 2', i: 'i = 3', seen: '[3, 7, 2]', best: 'max = 7', left: 'V = 1', tone: 'purple' as const },
    { iter: 'Exit', i: 'i = 4', seen: '[3, 7, 2, 5]', best: 'max = 7', left: 'V = 0', tone: 'ok' as const },
  ];

  return (
    <svg
      viewBox="0 0 840 206"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 840, margin: '0 auto' }}
      role="img"
      aria-label="Concrete trace of finding the maximum of array [3, 7, 2, 5] showing the loop invariant max equals the largest value seen so far and variant V decreasing from 3 to 0"
    >
      <defs>
        <marker id="algo01-max-arr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--border-strong)" />
        </marker>
      </defs>

      <rect
        x="10"
        y="8"
        width="820"
        height="190"
        rx="10"
        fill="var(--bg-elevated)"
        stroke="var(--border-strong)"
        strokeWidth="1.5"
      />
      <text x="26" y="31" fontSize="12" fontWeight="700" fill="var(--text)">
        Concrete Example: Find Maximum of a = [3, 7, 2, 5] (Precondition P: array length n &gt;= 1)
      </text>

      {steps.map((s, idx) => {
        const x = 26 + idx * 200;
        const color = `var(--${s.tone})`;
        const soft = `var(--${s.tone}-soft)`;
        const border = `var(--${s.tone}-border)`;
        return (
          <g key={s.iter}>
            <rect x={x} y={48} width="184" height="108" rx="8" fill={soft} stroke={border} strokeWidth="1.5" />
            <text x={x + 14} y={69} fontSize="11" fontWeight="700" fill={color}>
              {s.iter} ({s.i})
            </text>
            <text x={x + 14} y={90} fontSize="10" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
              seen: {s.seen}
            </text>
            <rect x={x + 12} y={100} width="160" height="22" rx="4" fill="var(--bg-elevated)" stroke={border} />
            <text x={x + 92} y={115} textAnchor="middle" fontSize="10.2" fontWeight="700" fontFamily="var(--font-mono)" fill={color}>
              I holds: {s.best}
            </text>
            <text x={x + 14} y={142} fontSize="9.8" fontFamily="var(--font-mono)" fill="var(--text-muted)">
              steps left: {s.left}
            </text>
            {idx < steps.length - 1 && (
              <line
                x1={x + 184}
                y1={102}
                x2={x + 200}
                y2={102}
                stroke="var(--border-strong)"
                strokeWidth="1.6"
                markerEnd="url(#algo01-max-arr)"
              />
            )}
          </g>
        );
      })}

      <text x="420" y="180" textAnchor="middle" fontSize="10.2" fontWeight="650" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        Hoare Triple: &#123;n &gt;= 1&#125; find_max(a) &#123;result = max(a[0..n-1])&#125; — Loop stops when V = 0 (i = n)
      </text>
    </svg>
  );
}

function LoopInvariantCycleSvg() {
  return (
    <svg
      viewBox="0 0 840 218"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 840, margin: '0 auto' }}
      role="img"
      aria-label="Loop invariant proof cycle showing Initialization from Precondition P, Maintenance across loop body with decreasing Variant V, and Termination implying Postcondition Q"
    >
      <defs>
        <marker id="algo01-inv-arr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--accent)" />
        </marker>
        <marker id="algo01-inv-ok" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--ok)" />
        </marker>
      </defs>

      <rect
        x="10"
        y="8"
        width="820"
        height="202"
        rx="10"
        fill="var(--bg-elevated)"
        stroke="var(--border-strong)"
        strokeWidth="1.5"
      />
      <text x="26" y="31" fontSize="12" fontWeight="700" fill="var(--text)">
        Hoare Triple &#123;P&#125; while (G) do S &#123;Q&#125;: Inductive Proof Structure for Total Correctness
      </text>

      {/* Precondition P */}
      <rect x="26" y="72" width="136" height="64" rx="8" fill="var(--accent-soft)" stroke="var(--accent)" strokeWidth="1.6" />
      <text x="94" y="96" textAnchor="middle" fontSize="11.5" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--accent)">
        Precondition P
      </text>
      <text x="94" y="116" textAnchor="middle" fontSize="9.8" fill="var(--text-secondary)">
        Valid input state
      </text>

      {/* Arrow P -> Init -> Invariant */}
      <line x1="162" y1="104" x2="210" y2="104" stroke="var(--accent)" strokeWidth="2" markerEnd="url(#algo01-inv-arr)" />
      <text x="186" y="94" textAnchor="middle" fontSize="9.2" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--accent)">
        Init
      </text>

      {/* Loop Invariant I */}
      <rect x="216" y="54" width="194" height="100" rx="9" fill="var(--purple-soft)" stroke="var(--purple)" strokeWidth="1.8" />
      <text x="313" y="78" textAnchor="middle" fontSize="12" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--purple)">
        Invariant I holds
      </text>
      <text x="313" y="98" textAnchor="middle" fontSize="10" fill="var(--text-secondary)">
        True before 1st iteration
      </text>
      <text x="313" y="115" textAnchor="middle" fontSize="10" fill="var(--text-secondary)">
        &amp; preserved by every step
      </text>
      <rect x="230" y="126" width="166" height="20" rx="4" fill="var(--bg-elevated)" stroke="var(--purple-border)" />
      <text x="313" y="140" textAnchor="middle" fontSize="9.5" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--purple)">
        Variant V &gt;= 0 shrinks
      </text>

      {/* Maintenance Loop Body */}
      <path
        d="M 410 78 C 474 36, 566 36, 566 96 C 566 154, 474 162, 416 128"
        fill="none"
        stroke="var(--accent)"
        strokeWidth="2"
        markerEnd="url(#algo01-inv-arr)"
      />
      <rect x="454" y="44" width="166" height="44" rx="7" fill="var(--warn-soft)" stroke="var(--warn-border)" />
      <text x="537" y="62" textAnchor="middle" fontSize="10" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--warn)">
        If Guard G true:
      </text>
      <text x="537" y="78" textAnchor="middle" fontSize="9.4" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        Run S: V&#39; &lt; V, keep I
      </text>

      {/* Arrow Termination -> Postcondition Q */}
      <line x1="410" y1="104" x2="640" y2="104" stroke="var(--ok)" strokeWidth="2" markerEnd="url(#algo01-inv-ok)" />
      <rect x="448" y="114" width="166" height="22" rx="4" fill="var(--ok-soft)" stroke="var(--ok-border)" />
      <text x="531" y="129" textAnchor="middle" fontSize="9.4" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--ok)">
        Guard G false (V = 0)
      </text>

      {/* Postcondition Q */}
      <rect x="646" y="64" width="166" height="80" rx="8" fill="var(--ok-soft)" stroke="var(--ok)" strokeWidth="1.8" />
      <text x="729" y="90" textAnchor="middle" fontSize="11.5" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--ok)">
        Postcondition Q
      </text>
      <text x="729" y="109" textAnchor="middle" fontSize="9.8" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        I and (not G) =&gt; Q
      </text>
      <text x="729" y="127" textAnchor="middle" fontSize="9.4" fill="var(--text-muted)">
        Output proved correct
      </text>

      <text x="420" y="193" textAnchor="middle" fontSize="10.2" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        Partial Correctness (Init + Maintenance + Exit) + Decreasing Variant V =&gt; Total Correctness
      </text>
    </svg>
  );
}

function MergeSortTree8Svg() {
  return (
    <svg
      viewBox="0 0 840 228"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 840, margin: '0 auto' }}
      role="img"
      aria-label="Recursion tree for Merge Sort on 8 elements showing T(n) = 2T(n/2) + n expanding into 1 node of size 8, 2 nodes of size 4, 4 nodes of size 2, and 8 leaves of size 1 with total work 8 at every level"
    >
      <rect
        x="10"
        y="8"
        width="820"
        height="212"
        rx="10"
        fill="var(--bg-elevated)"
        stroke="var(--border-strong)"
        strokeWidth="1.5"
      />
      <text x="26" y="31" fontSize="12" fontWeight="700" fill="var(--text)">
        Recursion Tree Picture: Merge Sort T(n) = 2T(n/2) + n on Input Size n = 8 (a = 2, b = 2, f(n) = n)
      </text>

      {/* Level 0: 1 node of size 8 */}
      <line x1="330" y1="68" x2="180" y2="92" stroke="var(--border-strong)" strokeWidth="1.4" />
      <line x1="330" y1="68" x2="480" y2="92" stroke="var(--border-strong)" strokeWidth="1.4" />
      <rect x="280" y="46" width="100" height="24" rx="5" fill="var(--accent-soft)" stroke="var(--accent)" strokeWidth="1.4" />
      <text x="330" y="62" textAnchor="middle" fontSize="10.2" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--accent)">
        size 8
      </text>
      <text x="646" y="62" fontSize="10.2" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        1 x 8 = 8 work
      </text>

      {/* Level 1: 2 nodes of size 4 */}
      {[180, 480].map((cx) => (
        <g key={`l1-${cx}`}>
          <line x1={cx} y1="116" x2={cx - 75} y2="138" stroke="var(--border-strong)" strokeWidth="1.3" />
          <line x1={cx} y1="116" x2={cx + 75} y2="138" stroke="var(--border-strong)" strokeWidth="1.3" />
          <rect x={cx - 46} y="92" width="92" height="24" rx="5" fill="var(--purple-soft)" stroke="var(--purple)" strokeWidth="1.4" />
          <text x={cx} y="108" textAnchor="middle" fontSize="10" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--purple)">
            size 4
          </text>
        </g>
      ))}
      <text x="646" y="108" fontSize="10.2" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        2 x 4 = 8 work
      </text>

      {/* Level 2: 4 nodes of size 2 */}
      {[105, 255, 405, 555].map((cx) => (
        <g key={`l2-${cx}`}>
          <line x1={cx} y1="162" x2={cx - 32} y2="176" stroke="var(--border-strong)" strokeWidth="1.2" />
          <line x1={cx} y1="162" x2={cx + 32} y2="176" stroke="var(--border-strong)" strokeWidth="1.2" />
          <rect x={cx - 38} y="138" width="76" height="24" rx="5" fill="var(--warn-soft)" stroke="var(--warn-border)" strokeWidth="1.4" />
          <text x={cx} y="154" textAnchor="middle" fontSize="9.8" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--warn)">
            size 2
          </text>
        </g>
      ))}
      <text x="646" y="154" fontSize="10.2" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        4 x 2 = 8 work
      </text>

      {/* Level 3: 8 leaves of size 1 */}
      {[73, 137, 223, 287, 373, 437, 523, 587].map((cx) => (
        <g key={`l3-${cx}`}>
          <rect x={cx - 24} y="176" width="48" height="22" rx="4" fill="var(--ok-soft)" stroke="var(--ok-border)" strokeWidth="1.3" />
          <text x={cx} y="191" textAnchor="middle" fontSize="9.4" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--ok)">
            1
          </text>
        </g>
      ))}
      <text x="646" y="191" fontSize="10.2" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--ok)">
        8 leaves = 8 work
      </text>

      {/* Column divider */}
      <line x1="630" y1="42" x2="630" y2="204" stroke="var(--border)" strokeDasharray="4 3" strokeWidth="1.2" />
      <text x="730" y="208" textAnchor="middle" fontSize="9.2" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        height = log2(8) = 3 splits
      </text>
    </svg>
  );
}

function MasterTheoremRegimesSvg() {
  const regimes = [
    {
      title: 'Case 1: Leaf-Heavy',
      cond: 'f(n) = O(n^(log_b a - eps))',
      bound: 'Theta(n^(log_b a))',
      bars: [22, 48, 92],
      tone: 'accent' as const,
      desc: 'Leaves dominate total work',
    },
    {
      title: 'Case 2: Balanced',
      cond: 'f(n) = Theta(n^(log_b a) log^k n)',
      bound: 'Theta(n^(log_b a) log^(k+1) n)',
      bars: [64, 64, 64],
      tone: 'purple' as const,
      desc: 'Equal work at every depth',
    },
    {
      title: 'Case 3: Root-Heavy',
      cond: 'f(n) = Omega(n^(log_b a + eps))',
      bound: 'Theta(f(n)) (+ regularity)',
      bars: [96, 46, 18],
      tone: 'ok' as const,
      desc: 'Root work shrinks downward',
    },
  ];

  return (
    <svg
      viewBox="0 0 840 236"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 840, margin: '0 auto' }}
      role="img"
      aria-label="Master Theorem three regimes showing level-by-level work distribution for Leaf-Heavy Case 1, Balanced Case 2, and Root-Heavy Case 3"
    >
      <rect
        x="10"
        y="8"
        width="820"
        height="220"
        rx="10"
        fill="var(--bg-elevated)"
        stroke="var(--border-strong)"
        strokeWidth="1.5"
      />
      <text x="26" y="31" fontSize="12" fontWeight="700" fill="var(--text)">
        T(n) = aT(n/b) + f(n): Level-by-Level Work Profile Across the Recursion Tree
      </text>

      {regimes.map((r, idx) => {
        const x = 24 + idx * 268;
        const color = `var(--${r.tone})`;
        const soft = `var(--${r.tone}-soft)`;
        const border = `var(--${r.tone}-border)`;
        return (
          <g key={r.title} transform={`translate(${x}, 46)`}>
            <rect x="0" y="0" width="252" height="168" rx="8" fill={soft} stroke={border} strokeWidth="1.5" />
            <text x="14" y="21" fontSize="11.5" fontWeight="700" fill={color}>
              {r.title}
            </text>
            <text x="14" y="37" fontSize="9.4" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
              {r.cond}
            </text>

            {/* 3 recursion depth bars: Root, Mid, Leaves */}
            {['Root', 'Mid', 'Leaf'].map((lvl, bIdx) => {
              const by = 48 + bIdx * 22;
              const bw = r.bars[bIdx] * 1.45;
              return (
                <g key={lvl}>
                  <text x="14" y={by + 12} fontSize="9.5" fontFamily="var(--font-mono)" fill="var(--text-muted)">
                    {lvl}
                  </text>
                  <rect x="52" y={by + 2} width="150" height="12" rx="3" fill="var(--bg-elevated)" stroke="var(--border)" />
                  <rect x="52" y={by + 2} width={bw} height="12" rx="3" fill={color} opacity={0.85} />
                </g>
              );
            })}

            <text x="126" y="127" textAnchor="middle" fontSize="9.4" fill="var(--text-muted)">
              {r.desc}
            </text>

            <rect x="12" y="135" width="228" height="23" rx="4" fill="var(--bg-elevated)" stroke={border} />
            <text x="126" y="150" textAnchor="middle" fontSize="9" fontWeight="700" fontFamily="var(--font-mono)" fill={color}>
              T(n) = {r.bound}
            </text>
          </g>
        );
      })}
    </svg>
  );
}

function AkraBazziBalanceSvg() {
  return (
    <svg
      viewBox="0 0 840 212"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 840, margin: '0 auto' }}
      role="img"
      aria-label="Akra-Bazzi asymmetric recursion tree comparison for T(n/3) + T(2n/3) + n versus Median-of-Medians T(n/5) + T(7n/10) + n"
    >
      <defs>
        <marker id="algo01-ab-arr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--accent)" />
        </marker>
        <marker id="algo01-ab-ok" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--ok)" />
        </marker>
      </defs>

      <rect x="10" y="8" width="820" height="196" rx="10" fill="var(--bg-elevated)" stroke="var(--border-strong)" strokeWidth="1.5" />
      <text x="26" y="31" fontSize="12" fontWeight="700" fill="var(--text)">
        Akra–Bazzi Balancing Equation: Sum(a_i * b_i^p) = 1 Handles Asymmetric Splits
      </text>

      {/* Left: Asymmetric Balanced (1/3 + 2/3 = 1 -> p = 1) */}
      <rect x="24" y="46" width="386" height="144" rx="8" fill="var(--accent-soft)" stroke="var(--accent-border)" strokeWidth="1.4" />
      <text x="40" y="68" fontSize="11.2" fontWeight="700" fill="var(--accent)">
        A. T(n) = T(n/3) + T(2n/3) + n  (p = 1)
      </text>
      <rect x="167" y="82" width="100" height="26" rx="5" fill="var(--bg-elevated)" stroke="var(--accent)" />
      <text x="217" y="99" textAnchor="middle" fontSize="10.2" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
        cost = n
      </text>
      <line x1="194" y1="108" x2="124" y2="132" stroke="var(--accent)" strokeWidth="1.7" markerEnd="url(#algo01-ab-arr)" />
      <line x1="240" y1="108" x2="310" y2="132" stroke="var(--accent)" strokeWidth="1.7" markerEnd="url(#algo01-ab-arr)" />
      <rect x="42" y="136" width="152" height="26" rx="5" fill="var(--bg-elevated)" stroke="var(--accent)" />
      <text x="118" y="153" textAnchor="middle" fontSize="9.6" fontFamily="var(--font-mono)" fill="var(--text)">
        T(n/3) depth log3
      </text>
      <rect x="218" y="136" width="174" height="26" rx="5" fill="var(--bg-elevated)" stroke="var(--accent)" />
      <text x="305" y="153" textAnchor="middle" fontSize="9.6" fontFamily="var(--font-mono)" fill="var(--text)">
        T(2n/3) depth log3/2
      </text>
      <text x="217" y="180" textAnchor="middle" fontSize="9.8" fontWeight="650" fontFamily="var(--font-mono)" fill="var(--accent)">
        (1/3)^1 + (2/3)^1 = 1 =&gt; Theta(n log n)
      </text>

      {/* Right: Median of Medians (1/5 + 7/10 = 9/10 < 1 -> p < 1) */}
      <rect x="430" y="46" width="386" height="144" rx="8" fill="var(--ok-soft)" stroke="var(--ok-border)" strokeWidth="1.4" />
      <text x="446" y="68" fontSize="11.2" fontWeight="700" fill="var(--ok)">
        B. Median-of-Medians: T(n/5) + T(7n/10) + n
      </text>
      <rect x="573" y="82" width="100" height="26" rx="5" fill="var(--bg-elevated)" stroke="var(--ok)" />
      <text x="623" y="99" textAnchor="middle" fontSize="10.2" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
        cost = n
      </text>
      <line x1="600" y1="108" x2="532" y2="132" stroke="var(--ok)" strokeWidth="1.7" markerEnd="url(#algo01-ab-ok)" />
      <line x1="646" y1="108" x2="714" y2="132" stroke="var(--ok)" strokeWidth="1.7" markerEnd="url(#algo01-ab-ok)" />
      <rect x="458" y="136" width="142" height="26" rx="5" fill="var(--bg-elevated)" stroke="var(--ok)" />
      <text x="529" y="153" textAnchor="middle" fontSize="9.8" fontFamily="var(--font-mono)" fill="var(--text)">
        T(n/5): 20%
      </text>
      <rect x="640" y="136" width="152" height="26" rx="5" fill="var(--bg-elevated)" stroke="var(--ok)" />
      <text x="716" y="153" textAnchor="middle" fontSize="9.8" fontFamily="var(--font-mono)" fill="var(--text)">
        T(7n/10): 70%
      </text>
      <text x="623" y="180" textAnchor="middle" fontSize="9.8" fontWeight="650" fontFamily="var(--font-mono)" fill="var(--ok)">
        1/5 + 7/10 = 0.9 &lt; 1 =&gt; p &lt; 1 =&gt; Theta(n)
      </text>
    </svg>
  );
}

export const correctnessAndRecurrencesTopic: Topic = {
  id: 'correctness-and-recurrence-bounds',
  number: '2.1',
  title: 'Formal Correctness Proofs & Recurrence Analysis',
  summary:
    'Prove loops terminate with exact outputs using Hoare invariants and variants, then bound divide-and-conquer recurrences with Master Theorem and Akra–Bazzi.',
  status: 'ready',
  sections: [
    {
      id: 'loop-invariants-and-asymptotics',
      number: '2.1.1',
      title: 'Loop Invariants, Termination Variants & Asymptotic Cost Models',
      depth: 'concept',
      summary:
        'Replace hand-waving tests with inductive loop invariants and decreasing integer variants, then distinguish per-operation worst-case bounds from sequence-wide amortized bounds.',
      prerequisites: ['Chapter 1 (algo-11-sorting-graphs-basics): Asymptotics & Binary Search'],
      terms: [
        'Loop Invariant',
        'Total Correctness',
        'Loop Variant',
        'Amortized Cost',
      ],
      slides: [
        {
          id: 'correctness-vocabulary-primer',
          title: 'Plain-English Primer: Proving a Loop Never Lies',
          subtitle: 'Precondition, Postcondition, Invariant, Variant, and Hoare Triple on four numbers',
          tag: 'Concept · Vocabulary On-Ramp',
          fragments: 3,
          takeaway:
            'Think of a correctness proof as a contract: promise valid input (P), keep one simple fact true on every turn (I), count down to zero (V), and deliver the right answer (Q).',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
              <FindMaxTraceSvg />
              <div className="lab-grid-3">
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box">
                    <div className="panel-box-title">1. Contract: P, Q &amp; Hoare Triple</div>
                    <p style={{ margin: 0, fontSize: '0.82rem', color: 'var(--text-secondary)' }}>
                      A <strong>Precondition</strong> (<MathFormula tex="P" />) states what must be true before code
                      runs (here, <code>n &gt;= 1</code>). A <strong>Postcondition</strong> (<MathFormula tex="Q" />)
                      states the promised result. A <strong>Hoare Triple</strong>{' '}
                      <MathFormula tex="\{P\}\;S\;\{Q\}" /> says: if <MathFormula tex="P" /> holds and code{' '}
                      <MathFormula tex="S" /> finishes, <MathFormula tex="Q" /> holds.
                    </p>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--purple-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--purple)' }}>
                      2. Loop Invariant (I)
                    </div>
                    <p style={{ margin: 0, fontSize: '0.82rem', color: 'var(--text-secondary)' }}>
                      A steady truth that stays unbroken before and after every iteration. While scanning{' '}
                      <code>[3, 7, 2, 5]</code>, our invariant <MathFormula tex="I" /> is plain English:{' '}
                      <em>&ldquo;max holds the largest number among the elements inspected so far.&rdquo;</em>
                    </p>
                  </div>
                </Fragment>
                <Fragment index={3} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--ok-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--ok)' }}>
                      3. Termination Variant (V)
                    </div>
                    <p style={{ margin: 0, fontSize: '0.82rem', color: 'var(--text-secondary)' }}>
                      A whole-number countdown that never drops below zero and gets strictly smaller every turn—here{' '}
                      <MathFormula tex="V = n - i" />, shrinking <code>3 → 2 → 1 → 0</code>. Since you cannot count
                      down forever in whole numbers, the loop <em>must</em> stop.
                    </p>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                Suppose a teammate hands you a loop that scans an array and returns its largest element. Testing it on
                ten sample arrays gives you confidence, yet a sneaky edge case—like an array of length one, all negative
                numbers, or the maximum sitting at the very last index—can still slip through. Formal correctness proofs
                replace guesswork with a tiny, reusable contract.
              </p>
              <p>
                Trace the four boxes for <code>a = [3, 7, 2, 5]</code> from left to right. Before the loop begins, we
                assume the <strong>Precondition</strong> <MathFormula tex="P" /> (at least one element exists) and set{' '}
                <code>max = a[0] = 3</code> with <code>i = 1</code>. Notice that the <strong>Loop Invariant</strong>{' '}
                <MathFormula tex="I" /> already holds: out of the one element seen so far (<code>[3]</code>), <code>3</code>{' '}
                is indeed the largest. At Step 1 we see <code>7</code> and update <code>max = 7</code>; at Step 2 we see{' '}
                <code>2</code> and leave <code>max = 7</code>. Every turn shrinks the <strong>Termination Variant</strong>{' '}
                <MathFormula tex="V = n - i" /> by one (<code>3 → 2 → 1 → 0</code>).
              </p>
              <p>
                When <code>V</code> reaches zero, all four elements have been inspected and the same invariant now reads
                exactly like our promised <strong>Postcondition</strong> <MathFormula tex="Q" />: <code>max</code> is
                the largest element in the entire array. That entire promise is written compactly as a{' '}
                <strong>Hoare Triple</strong> <MathFormula tex="\{P\}\;S\;\{Q\}" />. Next, let us turn this concrete
                picture into the general inductive proof diagram that works on any loop.
              </p>
            </>
          ),
          terms: ['Loop Invariant', 'Loop Variant', 'Total Correctness'],
        },
        {
          id: 'loop-invariants-total-correctness',
          title: 'Loop Invariants & Total Correctness: The Formal Proof Cycle',
          subtitle: 'Proving correctness for all inputs via Initialization, Maintenance, Termination, and a Variant Function',
          tag: 'Concept · Formal Correctness',
          fragments: 3,
          takeaway:
            'Partial correctness proves an output is right IF the loop halts; pairing a Loop Invariant with a strictly decreasing natural-number Variant proves Total Correctness.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
              <LoopInvariantCycleSvg />
              <div className="lab-grid-3">
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box">
                    <div className="panel-box-title">1. Initialization &amp; Maintenance</div>
                    <p style={{ margin: 0, fontSize: '0.82rem', color: 'var(--text-secondary)' }}>
                      Show invariant <MathFormula tex="I" /> holds under Precondition <MathFormula tex="P" /> before
                      iteration 1, and that any iteration with Guard <MathFormula tex="G" /> true preserves{' '}
                      <MathFormula tex="I" />.
                    </p>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box">
                    <div className="panel-box-title">2. Termination (Exit Condition)</div>
                    <p style={{ margin: 0, fontSize: '0.82rem', color: 'var(--text-secondary)' }}>
                      When Guard <MathFormula tex="G" /> becomes false, <MathFormula tex="I \land \neg G" /> must
                      logically entail Postcondition <MathFormula tex="Q" /> across every boundary case.
                    </p>
                  </div>
                </Fragment>
                <Fragment index={3} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--ok-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--ok)' }}>
                      3. Decreasing Variant Function
                    </div>
                    <p style={{ margin: 0, fontSize: '0.82rem', color: 'var(--text-secondary)' }}>
                      Map state to an integer <MathFormula tex="V \ge 0" /> that strictly drops each iteration (
                      <MathFormula tex="V' &lt; V" />), ruling out infinite loops by well-ordering.
                    </p>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                The diagram above generalizes our four-number example to any <code>while (G) do S</code> loop, where{' '}
                <strong>Guard</strong> <MathFormula tex="G" /> is simply the loop&rsquo;s continuation test (like{' '}
                <code>i &lt; n</code>) and <strong>body</strong> <MathFormula tex="S" /> is the code inside the braces.
                Think of the proof as mathematical induction over iterations: <strong>Initialization</strong> is the base
                case proving <MathFormula tex="I" /> is true before the very first pass, and <strong>Maintenance</strong>{' '}
                is the inductive step proving that if <MathFormula tex="I" /> and <MathFormula tex="G" /> hold at the top
                of the loop, running <MathFormula tex="S" /> leaves <MathFormula tex="I" /> true at the bottom.
              </p>
              <p>
                Notice the subtle gap between <strong>partial correctness</strong> and <strong>total correctness</strong>.
                Initialization, maintenance, and the exit implication <MathFormula tex="I \land \neg G \implies Q" />{' '}
                only guarantee that the answer is right <em>if</em> the loop ever finishes—an infinite loop technically
                satisfies partial correctness because it never returns a wrong answer! That is why the purple box also
                tracks a non-negative integer <strong>Variant</strong> <MathFormula tex="V \ge 0" />. Because every
                non-empty set of non-negative integers has a smallest element (the <em>well-ordering principle</em>), a
                whole number cannot shrink forever.
              </p>
              <p>
                Put together, these four pieces prove <strong>total correctness</strong> for every possible valid input
                at once, without running a single test case. Next, let us apply this exact cycle to a classic algorithm
                where subtle bugs love to hide: binary search.
              </p>
            </>
          ),
          terms: ['Loop Invariant', 'Total Correctness', 'Loop Variant'],
          references: [
            {
              label: 'An Axiomatic Basis for Computer Programming',
              authors: 'Hoare, C. A. R.',
              venue: 'Communications of the ACM, 12(10), pp. 576–580',
              year: 1969,
            },
          ],
        },
        {
          id: 'binary-search-invariant-walkthrough',
          title: 'Binary Search Under the Microscope: Half-Open [lo, hi) Proofs',
          subtitle: 'Eliminating off-by-one infinite loops and midpoint integer overflow with a strict loop invariant',
          tag: 'Concept · Proof Walkthrough',
          takeaway:
            'Half-open intervals [lo, hi) make lo == hi the clean termination boundary and guarantee hi - lo strictly shrinks on every branch.',
          visual: (
            <CodeWalkthrough
              title="Lower-Bound Binary Search on Sorted Array a[0..n-1]"
              filename="lower_bound.c"
              language="c"
              code={`size_t lower_bound(const int *a, size_t n, int target) {
    size_t lo = 0, hi = n;
    // Invariant I: all indices < lo have a[i] < target;
    //              all indices >= hi have a[i] >= target.
    while (lo < hi) {
        size_t mid = lo + (hi - lo) / 2;
        if (a[mid] < target) {
            lo = mid + 1;
        } else {
            hi = mid;
        }
    }
    return lo;
}`}
              steps={[
                {
                  title: '1. Initialization on Half-Open [0, n)',
                  lines: [2, 3, 4],
                  tag: 'Initialization',
                  explanation:
                    'At entry, lo = 0 and hi = n. Both outer regions [0, 0) and [n, n) are empty, so the universal invariant I holds vacuously—even when n = 0.',
                },
                {
                  title: '2. Overflow-Safe Midpoint Inside [lo, hi)',
                  lines: [5, 6],
                  tag: 'Bounds & Overflow',
                  explanation:
                    'Because lo < hi, integer division yields lo <= mid < hi, so a[mid] is always in bounds. Computing lo + (hi - lo) / 2 prevents unsigned/signed overflow in (lo + hi) / 2 when n > SIZE_MAX / 2.',
                },
                {
                  title: '3. Maintenance & Strict Variant V = hi - lo',
                  lines: [7, 8, 9, 10, 11],
                  tag: 'Maintenance & Variant',
                  explanation:
                    'If a[mid] < target, lo becomes mid + 1 (since mid >= lo, hi - lo strictly drops). Otherwise a[mid] >= target, so setting hi = mid preserves I and drops hi - lo because mid < hi.',
                },
                {
                  title: '4. Termination at lo == hi Yields Exact Answer',
                  lines: [13],
                  tag: 'Termination',
                  explanation:
                    'When the guard fails, lo == hi (cannot overshoot because mid < hi and mid + 1 <= hi). By I, every index < lo is < target and every index >= lo is >= target—so lo is the exact lower bound.',
                },
              ]}
            />
          ),
          notes: (
            <>
              <p>
                Jon Bentley famously noted in <em>Programming Pearls</em> (1986) that most engineers mis-write binary
                search on their first attempt—either getting stuck in an infinite loop on a two-element range or drifting
                off by one on duplicates. Even widely copied textbook implementations hid the{' '}
                <code>(lo + hi) / 2</code> integer overflow bug until Joshua Bloch publicized it in 2006.
              </p>
              <p>
                Why does the half-open interval <code>[lo, hi)</code>—meaning <code>lo</code> is included while{' '}
                <code>hi</code> is excluded—make the proof effortless? Follow the four steps above: initially{' '}
                <code>lo = 0</code> and <code>hi = n</code>, so zero elements have been ruled out on either side and the
                invariant is trivially true. On every pass, integer division guarantees <code>lo &lt;= mid &lt; hi</code>.
                That single inequality proves both branches shrink the candidate count <code>V = hi - lo</code> strictly:
                raising <code>lo</code> to <code>mid + 1</code> moves it past <code>mid</code>, and lowering{' '}
                <code>hi</code> to <code>mid</code> drops it below the old <code>hi</code>.
              </p>
              <Callout kind="invariant" title="Why Half-Open [lo, hi) Beats Closed [lo, hi]">
                With half-open intervals, <code>hi - lo</code> equals the exact number of remaining candidates, empty
                ranges cleanly satisfy <code>lo == hi</code> (handling <code>n = 0</code> with zero special cases), and{' '}
                <code>hi = mid</code> avoids subtracting <code>1</code> from <code>0</code> on unsigned{' '}
                <code>size_t</code> indices.
              </Callout>
            </>
          ),
          references: [
            {
              label: 'Programming Pearls (Column 4: Writing Correct Programs)',
              authors: 'Bentley, J. L.',
              venue: 'Addison-Wesley (2nd ed., 2000)',
              year: 1986,
            },
          ],
        },
        {
          id: 'asymptotics-worst-case-vs-amortized',
          title: 'Asymptotic Cost Models: Worst-Case Per-Op vs. Amortized Bounds',
          subtitle: 'Why a single O(n) resize inside n appends does not make the sequence quadratic',
          tag: 'Concept · Cost Models',
          fragments: 2,
          takeaway:
            'Worst-case analysis bounds the single slowest operation; amortized analysis bounds the average cost across any worst-case sequence of m operations.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
              <MetricChart
                title="Total Element Writes for n = 10,000 Dynamic Appends (Log₁₀ Scale)"
                defaultScale="log"
                items={[
                  {
                    label: 'Naive +1 Realloc',
                    sublabel: 'Copies i items on i-th push -> Theta(n^2)',
                    value: 50005000,
                    displayValue: '50,005,000 writes',
                    tone: 'danger',
                  },
                  {
                    label: '2x Doubling Array',
                    sublabel: 'Copies at powers of 2 -> < 3n writes',
                    value: 26383,
                    displayValue: '26,383 writes (2.64/op)',
                    tone: 'ok',
                  },
                  {
                    label: 'Pre-Sized Buffer',
                    sublabel: 'Exact capacity upfront -> n writes',
                    value: 10000,
                    displayValue: '10,000 writes (1.00/op)',
                    tone: 'accent',
                  },
                ]}
                footnote="Quick reminder: O bounds from above, Omega from below, and Theta bounds tightly as n grows. Doubling copies 1+2+4+...+8192 = 16,383 items plus 10,000 writes."
              />
              <div className="lab-grid-2">
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box">
                    <div className="panel-box-title">1. Worst-Case vs. Amortized (Not Average-Case!)</div>
                    <p style={{ margin: 0, fontSize: '0.82rem', color: 'var(--text-secondary)' }}>
                      Average-case assumes a <em>random input distribution</em>.{' '}
                      <strong>Amortized analysis</strong> assumes an <em>adversarial worst-case sequence</em> of{' '}
                      <MathFormula tex="m" /> operations and bounds <MathFormula tex="\frac{1}{m}\sum_{i=1}^m c_i" />.
                    </p>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--warn-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--warn)' }}>
                      2. Where Amortized Guarantees Can Still Hurt
                    </div>
                    <p style={{ margin: 0, fontSize: '0.82rem', color: 'var(--text-secondary)' }}>
                      Amortized <MathFormula tex="O(1)" /> allows occasional <MathFormula tex="O(n)" /> spikes. In
                      hard real-time loops or strict 99th-percentile (p99) latency budgets, you must pre-reserve or
                      de-amortize (Section 2.2.3).
                    </p>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                Once we prove an algorithm produces the right answer, the next question is how fast it runs as input
                size <MathFormula tex="n" /> grows. As a quick reminder, Big-O (<MathFormula tex="O" />) sets an upper
                growth ceiling, Big-Omega (<MathFormula tex="\Omega" />) sets a lower floor, and Big-Theta (
                <MathFormula tex="\Theta" />) pins growth tightly from both sides. Look at the dramatic gap for{' '}
                <code>10,000</code> appends above: growing a buffer by just one slot each time forces fifty million
                element writes, whereas doubling capacity cuts total work to just <code>26,383</code> writes—almost
                matching a pre-sized buffer!
              </p>
              <p>
                That example clarifies three distinct cost lenses that learners often confuse. <strong>Worst-case per
                operation</strong> bounds the single slowest call (<MathFormula tex="O(n)" /> on a resize).{' '}
                <strong>Expected or average-case</strong> relies on randomness in the algorithm or inputs.{' '}
                <strong>Amortized worst-case</strong> uses zero probability: against even the nastiest adversarial
                sequence of <MathFormula tex="m" /> operations, total work stays at most{' '}
                <MathFormula tex="m \cdot \hat{c}" />.
              </p>
              <p>
                We will prove those amortized bounds rigorously in Topic 2.2. First, let us learn the other classic
                runtime tool: solving recursive divide-and-conquer formulas in Section 2.1.2.
              </p>
            </>
          ),
          terms: ['Amortized Cost'],
          references: [
            {
              label: 'Introduction to Algorithms (4th ed., Ch. 2 & Ch. 16)',
              authors: 'Cormen, T. H., Leiserson, C. E., Rivest, R. L., & Stein, C.',
              venue: 'MIT Press',
              year: 2022,
            },
          ],
        },
      ],
    },
    {
      id: 'recurrences-master-akra-bazzi',
      number: '2.1.2',
      title: 'Solving Recurrences: Recursion Trees, Master Theorem & Akra–Bazzi',
      depth: 'mechanism',
      summary:
        'Compute tight asymptotic bounds for divide-and-conquer algorithms using the three Master Theorem regimes, then generalize to unequal splits via the Akra–Bazzi critical exponent.',
      prerequisites: ['Section 2.1.1 (Loop Invariants & Asymptotics)'],
      terms: ['Master Theorem', 'Akra–Bazzi Theorem', 'Critical Exponent'],
      slides: [
        {
          id: 'recurrence-vocabulary-and-tree-primer',
          title: 'Plain-English Primer: What Is a Recurrence & Recursion Tree?',
          subtitle: 'Reading a, b, f(n), and leaf count using Merge Sort on n = 8 items',
          tag: 'Mechanism · Vocabulary On-Ramp',
          fragments: 3,
          takeaway:
            'A recurrence defines runtime in terms of smaller copies of itself; drawing the recursion tree turns that self-reference into a plain sum of work per level.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
              <MergeSortTree8Svg />
              <div className="lab-grid-3">
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box">
                    <div className="panel-box-title">1. What Is a Recurrence T(n)?</div>
                    <p style={{ margin: 0, fontSize: '0.82rem', color: 'var(--text-secondary)' }}>
                      An equation that expresses the runtime on size <MathFormula tex="n" /> using the runtime on
                      smaller pieces. For Merge Sort, sorting 8 cards means sorting two halves of 4 cards, then merging
                      all 8: <MathFormula tex="T(n) = 2T(n/2) + n" />.
                    </p>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--purple-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--purple)' }}>
                      2. Parameters a, b &amp; Combine f(n)
                    </div>
                    <p style={{ margin: 0, fontSize: '0.82rem', color: 'var(--text-secondary)' }}>
                      In <MathFormula tex="T(n) = aT(n/b) + f(n)" />: <strong><MathFormula tex="a" /></strong> is how
                      many recursive subproblems you spawn (<code>a = 2</code>), <strong><MathFormula tex="b" /></strong>{' '}
                      is how much smaller each piece gets (<code>b = 2</code>), and{' '}
                      <strong><MathFormula tex="f(n)" /></strong> is the non-recursive split/merge work at the current
                      node (<code>f(n) = n</code>).
                    </p>
                  </div>
                </Fragment>
                <Fragment index={3} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--ok-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--ok)' }}>
                      3. Leaf Count n^(log_b a)
                    </div>
                    <p style={{ margin: 0, fontSize: '0.82rem', color: 'var(--text-secondary)' }}>
                      Halving <code>n = 8</code> takes <MathFormula tex="\log_2 8 = 3" /> levels to hit size 1. Each
                      level multiplies the node count by <MathFormula tex="a" />, yielding{' '}
                      <MathFormula tex="a^{\log_b n} = n^{\log_b a}" /> leaves (here{' '}
                      <MathFormula tex="8^{\log_2 2} = 8" /> leaves).
                    </p>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                Loops are easy to time because you just multiply iterations by work per iteration. Recursive algorithms
                feel trickier because their runtime formula references itself—that self-referencing equation is called a{' '}
                <strong>recurrence</strong>. The fastest way to build intuition is to unroll it into a{' '}
                <strong>recursion tree</strong>, just like the <code>n = 8</code> Merge Sort diagram above.
              </p>
              <p>
                Read the standard template <MathFormula tex="T(n) = aT(n/b) + f(n)" /> from left to right. The number{' '}
                <MathFormula tex="a" /> tells you how many branches grow from each box (branching factor);{' '}
                <MathFormula tex="b" /> tells you what fraction of the input size goes down each branch; and{' '}
                <MathFormula tex="f(n)" /> measures the work done outside recursion—such as splitting the array or
                merging sorted halves.
              </p>
              <p>
                Look down the right-hand column of our tree for <code>n = 8</code>: level 0 does <code>1 × 8 = 8</code>{' '}
                units of merge work, level 1 does <code>2 × 4 = 8</code>, level 2 does <code>4 × 2 = 8</code>, and the{' '}
                <code>8</code> leaves of size 1 do <code>8</code> base-case units. Total cost is simply the sum across
                all levels. Because each level happens to do equal work here, multiplying <code>n</code> by the height{' '}
                <MathFormula tex="\log_2 n" /> gives <MathFormula tex="\Theta(n \log n)" />. Next, the Master Theorem
                turns that tug-of-war between root work and leaf count into a three-case shortcut.
              </p>
            </>
          ),
          terms: ['Master Theorem'],
        },
        {
          id: 'master-theorem-three-regimes',
          title: 'The Master Theorem: Leaf-Heavy, Balanced & Root-Heavy Trees',
          subtitle: 'Comparing combine work f(n) against critical leaf-growth power n^(log_b a)',
          tag: 'Mechanism · Master Theorem',
          fragments: 3,
          takeaway:
            'In T(n) = aT(n/b) + f(n), compare f(n) to the leaf count n^(log_b a): whichever grows polynomially faster wins, or a tie multiplies by an extra log n factor.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
              <MasterTheoremRegimesSvg />
              <div className="lab-grid-3">
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box">
                    <div className="panel-box-title">1. Leaf-Heavy (Case 1)</div>
                    <p style={{ margin: 0, fontSize: '0.82rem', color: 'var(--text-secondary)' }}>
                      If <MathFormula tex="f(n) = O(n^{\log_b a - \epsilon})" /> for some constant{' '}
                      <MathFormula tex="\epsilon &gt; 0" />, branching outpaces combine work (e.g., Strassen matrix
                      multiply: <MathFormula tex="7T(n/2)+n^2 \implies \Theta(n^{\log_2 7})" />).
                    </p>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--purple-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--purple)' }}>
                      2. Balanced Levels (Case 2)
                    </div>
                    <p style={{ margin: 0, fontSize: '0.82rem', color: 'var(--text-secondary)' }}>
                      If <MathFormula tex="f(n) = \Theta(n^{\log_b a} \log^k n)" /> (<MathFormula tex="k \ge 0" />),
                      all <MathFormula tex="\log_b n" /> levels contribute evenly: multiply by{' '}
                      <MathFormula tex="\log n" /> to get <MathFormula tex="\Theta(n^{\log_b a}\log^{k+1} n)" />.
                    </p>
                  </div>
                </Fragment>
                <Fragment index={3} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--ok-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--ok)' }}>
                      3. Root-Heavy (Case 3)
                    </div>
                    <p style={{ margin: 0, fontSize: '0.82rem', color: 'var(--text-secondary)' }}>
                      If <MathFormula tex="f(n) = \Omega(n^{\log_b a + \epsilon})" /> <em>and</em> regularity{' '}
                      <MathFormula tex="af(n/b) \le c f(n)" /> (<MathFormula tex="c &lt; 1" />) holds, root work
                      dominates: <MathFormula tex="\Theta(f(n))" />.
                    </p>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                Every Master Theorem case asks one simple question: <em>where does the work live in the recursion
                tree?</em> Compare the root&rsquo;s combine work <MathFormula tex="f(n)" /> against the leaf count{' '}
                <MathFormula tex="n^{\log_b a}" />. In <strong>Case 1 (Leaf-Heavy)</strong>, branching multiplies so
                aggressively that the bottom layer dwarfs everything above it—for instance, Strassen&rsquo;s algorithm
                has <MathFormula tex="n^{\log_2 7} \approx n^{2.81}" />, which beats <MathFormula tex="f(n) = n^2" />{' '}
                by a polynomial gap of <MathFormula tex="\epsilon \approx 0.81" />.
              </p>
              <p>
                In <strong>Case 2 (Balanced)</strong>, root work and leaf count grow at the same rate (like Merge Sort
                with <MathFormula tex="k = 0" />, or Binary Search where <MathFormula tex="a=1, b=2, f(n)=1 = n^0" />{' '}
                gives <MathFormula tex="\Theta(\log n)" />). Every level pulls equal weight, so we pick up one extra{' '}
                <MathFormula tex="\log n" /> factor. In <strong>Case 3 (Root-Heavy)</strong>, work at depth 1 is a
                constant fraction <MathFormula tex="c &lt; 1" /> of the root (the <em>regularity condition</em>), so
                the geometric series stops right at the top: <MathFormula tex="T(n) = \Theta(f(n))" />.
              </p>
              <Callout kind="pitfall" title="Watch the Polynomial Gap Requirement">
                Cases 1 and 3 require a <strong>polynomial</strong> factor <MathFormula tex="n^\epsilon" /> gap
                between <MathFormula tex="f(n)" /> and <MathFormula tex="n^{\log_b a}" />. In{' '}
                <MathFormula tex="T(n) = 2T(n/2) + n / \log n" />, the term <MathFormula tex="n / \log n" /> is smaller
                than <MathFormula tex="n" />, yet not by any fixed power <MathFormula tex="n^\epsilon" />—so Master
                Theorem leaves a gap. Direct summation yields <MathFormula tex="\Theta(n \log \log n)" />.
              </Callout>
            </>
          ),
          terms: ['Master Theorem'],
          references: [
            {
              label: 'A General Method for Solving Divide-and-Conquer Recurrences',
              authors: 'Bentley, J. L., Haken, D., & Saxe, J. B.',
              venue: 'ACM SIGACT News, 12(3), pp. 36–44',
              year: 1980,
            },
          ],
        },
        {
          id: 'derivation-recursion-tree-and-gap',
          title: 'Derivation: Summing the Recursion Tree & Master Theorem’s Blind Spot',
          subtitle: 'Expanding T(n) = aT(n/b) + f(n) level by level—and seeing where equal-split assumptions fail',
          tag: 'Mechanism · Derivation',
          takeaway:
            'Summing a^i * f(n/b^i) turns recurrences into a geometric series; unequal subproblems break the single-depth formula.',
          visual: (
            <Derivation
              title="From Recursion Tree Sum to Master Theorem & Unequal-Split Failure"
              revealAllByDefault={false}
              steps={[
                {
                  label: 'Level-by-Level Work Expansion',
                  tex: 'T(n) = \\Theta(n^{\\log_b a}) + \\sum_{i=0}^{\\log_b n - 1} a^i f\\!\\left(\\frac{n}{b^i}\\right)',
                  note: 'Depth i has a^i nodes, each doing f(n / b^i) combine work. At depth log_b(n), leaves contribute Theta(n^(log_b a)).',
                },
                {
                  label: 'Factor Out Leaf Capacity n^(log_b a)',
                  tex: 'a^i f\\!\\left(\\frac{n}{b^i}\\right) = n^{\\log_b a} \\cdot \\frac{f(n / b^i)}{(n / b^i)^{\\log_b a}}',
                  note: 'Comparing f(m) against m^(log_b a) tells us whether level sums shrink (Case 3), stay flat (Case 2), or grow (Case 1).',
                },
                {
                  label: 'Example: Merge Sort (a = 2, b = 2, f(n) = n)',
                  tex: 'n^{\\log_2 2} = n^1 = n \\implies \\sum_{i=0}^{\\log_2 n - 1} 2^i \\frac{n}{2^i} = n \\log_2 n = \\Theta(n \\log n)',
                  note: 'Each level sums to exact cost n across log_2(n) levels (Case 2 with k = 0).',
                },
                {
                  label: 'Where Master Theorem Fails: Unequal Splits',
                  tex: 'T(n) = T(n/3) + T(2n/3) + n \\quad \\text{or} \\quad T(n) = T(n/5) + T(7n/10) + n',
                  note: 'Branches reach leaves at different depths (log_3 n vs. log_{3/2} n), so a single a*T(n/b) level index no longer exists!',
                },
              ]}
            />
          ),
          notes: (
            <>
              <p>
                Step through the derivation one line at a time to see that the Master Theorem is not magic—it is just
                bookkeeping on a geometric series. In Step 1, every internal level <MathFormula tex="i" /> contributes{' '}
                <MathFormula tex="a^i" /> nodes doing <MathFormula tex="f(n / b^i)" /> work each, while the bottom leaves
                contribute <MathFormula tex="\Theta(n^{\log_b a})" />.
              </p>
              <p>
                Step 2 pulls <MathFormula tex="n^{\log_b a}" /> outside the sum using the identity{' '}
                <MathFormula tex="a^i = n^{\log_b a} / (n / b^i)^{\log_b a}" />. That single algebraic trick exposes the
                ratio between combine work and leaf capacity at every subproblem size <MathFormula tex="m = n / b^i" />.
                Step 3 plugs in Merge Sort to verify that the factors cancel cleanly to <MathFormula tex="n \log_2 n" />.
              </p>
              <p>
                Look closely at Step 4 to see the Master Theorem&rsquo;s blind spot. Real algorithms like deterministic{' '}
                <strong>Median-of-Medians</strong> selection split into unequal chunks—one-fifth and seven-tenths—so
                branches hit base cases at different depths. Next, the Akra–Bazzi theorem solves arbitrary unequal splits
                in one unified equation.
              </p>
            </>
          ),
        },
        {
          id: 'akra-bazzi-unequal-splits',
          title: 'Akra–Bazzi Theorem: Solving Arbitrary Unequal Splits',
          subtitle: 'Finding the unique critical exponent p that balances heterogeneous recursion branches',
          tag: 'Mechanism · Akra–Bazzi',
          fragments: 2,
          takeaway:
            'Solve sum(a_i * b_i^p) = 1 for critical exponent p, then integrate g(u) / u^(p+1) from 1 to n: if sum(a_i * b_i) < 1 on linear g(n) = n, p < 1 immediately yields Theta(n).',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
              <AkraBazziBalanceSvg />
              <div className="lab-grid-2">
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box">
                    <div className="panel-box-title">1. Critical Exponent Equation</div>
                    <p style={{ margin: 0, fontSize: '0.82rem', color: 'var(--text-secondary)' }}>
                      For <MathFormula tex="T(x) = g(x) + \sum_{i=1}^k a_i T(b_i x)" /> (<MathFormula tex="a_i &gt; 0" />{' '}
                      copies, shrink ratios <MathFormula tex="0 &lt; b_i &lt; 1" />, non-recursive work{' '}
                      <MathFormula tex="g(x)" />), find the unique <MathFormula tex="p" /> with{' '}
                      <MathFormula tex="\sum_{i=1}^k a_i b_i^p = 1" />. Notice{' '}
                      <MathFormula tex="1/3 + 2/3 = 1 \implies p = 1" />, while{' '}
                      <MathFormula tex="1/5 + 7/10 = 0.9 &lt; 1 \implies p &lt; 1" />.
                    </p>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--ok-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--ok)' }}>
                      2. The Akra–Bazzi Integral Bound
                    </div>
                    <p style={{ margin: 0, fontSize: '0.82rem', color: 'var(--text-secondary)' }}>
                      <MathFormula tex="T(x) = \Theta\!\left(x^p\left(1 + \int_1^x \frac{g(u)}{u^{p+1}}\,du\right)\right)" />.
                      When <MathFormula tex="g(u) = u" /> and <MathFormula tex="p = 1" />, integrating{' '}
                      <MathFormula tex="1/u" /> gives <MathFormula tex="\Theta(x \log x)" />; when{' '}
                      <MathFormula tex="p &lt; 1" />, integrating <MathFormula tex="u^{-p}" /> yields{' '}
                      <MathFormula tex="x^{1-p}" />, canceling <MathFormula tex="x^p" /> to give{' '}
                      <MathFormula tex="\Theta(x)" />!
                    </p>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                Think of Akra–Bazzi as the universal upgrade to the Master Theorem. Instead of requiring all branches to
                have identical size <MathFormula tex="n/b" />, it lets branch <MathFormula tex="i" /> appear{' '}
                <MathFormula tex="a_i" /> times with its own shrink ratio <MathFormula tex="b_i \in (0, 1)" />, while{' '}
                <MathFormula tex="g(x)" /> plays the same role as <MathFormula tex="f(n)" />. The{' '}
                <strong>critical exponent</strong> <MathFormula tex="p" /> replaces <MathFormula tex="\log_b a" />: it is
                the unique exponent where weighted branch sizes balance exactly to <code>1</code>.
              </p>
              <p>
                Compare the two trees above. On the left, <code>1/3 + 2/3 = 1</code> already equals <code>1</code> at{' '}
                <MathFormula tex="p = 1" />, so every full slice across the tree costs <code>n</code> and the total is{' '}
                <MathFormula tex="\Theta(n \log n)" />—even though the right branch runs deeper than the left. On the
                right (Median-of-Medians), <code>1/5 + 7/10 = 0.9 &lt; 1</code>! Because shrinking a fraction raised to a
                smaller exponent makes it larger, we need <MathFormula tex="p &lt; 1" /> to bring the sum up to{' '}
                <code>1</code>. Plugging <MathFormula tex="p &lt; 1" /> into the integral makes the work decay
                geometrically so the entire algorithm runs in linear <MathFormula tex="\Theta(n)" /> time.
              </p>
              <p>
                Better still, Akra–Bazzi effortlessly resolves Master Theorem&rsquo;s logarithmic gap too: for{' '}
                <MathFormula tex="T(n) = 2T(n/2) + n/\log n" />, <MathFormula tex="p = 1" /> and{' '}
                <MathFormula tex="\int_2^n \frac{du}{u \ln u} = \ln \ln n" />, giving{' '}
                <MathFormula tex="\Theta(n \log \log n)" /> in two lines. Notice also that small rounding noise like{' '}
                <MathFormula tex="\lfloor n/3 \rfloor" /> is harmless as long as shifts stay{' '}
                <MathFormula tex="O(x / \log^2 x)" />.
              </p>
            </>
          ),
          terms: ['Akra–Bazzi Theorem', 'Critical Exponent'],
          references: [
            {
              label: 'On the Solution of Linear Recurrence Equations',
              authors: 'Akra, M., & Bazzi, L.',
              venue: 'Computational Optimization and Applications, 10(2), pp. 195–210',
              year: 1998,
            },
          ],
        },
        {
          id: 'check-recurrences-master-akra',
          title: 'Diagnostic Check: Master Theorem & Akra–Bazzi Bounds',
          subtitle: 'Predict → Observe → Explain (POE)',
          tag: 'Retrieval Check · Section 2.1.2',
          takeaway:
            'When recursive subproblem fractions sum strictly below 1 (with linear combine work), Akra–Bazzi yields p < 1 and a linear Theta(n) total bound.',
          visual: (
            <CheckQuestion
              scenario="Consider two recurrences: (R1) T(n) = 4T(n/2) + n^2, and (R2) T(n) = T(n/4) + T(2n/3) + n."
              prompt="What are the tight asymptotic bounds for R1 and R2—and why does R2 run in linear time?"
              options={[
                {
                  id: 'a',
                  label: 'R1 is Theta(n^2) via Case 3; R2 is Theta(n log n) via depth',
                  detail: 'Tree depth in R2 reaches log_{3/2}(n) levels of cost n.',
                },
                {
                  id: 'b',
                  label: 'R1 is Theta(n^2 log n) via Case 2; R2 is Theta(n) via p < 1',
                  detail: 'Fractions 1/4 + 2/3 = 11/12 < 1 shrink work geometrically.',
                },
                {
                  id: 'c',
                  label: 'R1 is Theta(n^2 log^2 n) via Case 2; R2 is Theta(n^2) total',
                  detail: 'Four branches of size n/2 double combine cost twice.',
                },
                {
                  id: 'd',
                  label: 'R1 is Theta(n^3) via Case 1; R2 is Theta(n log log n) total',
                  detail: 'Leaf count n^(log_2 4) outgrows quadratic combine work.',
                },
              ]}
              correctId="b"
              explanation="For R1, leaf growth is n^(log_2 4) = n^2, which matches f(n) = n^2 exactly—putting R1 in Master Theorem Case 2 (k = 0), yielding Theta(n^2 log n). For R2, 1/4 + 2/3 = 11/12 < 1, so the Akra-Bazzi critical exponent satisfies p < 1 and the work across levels decays geometrically as (11/12)^i * n, summing to Theta(n)."
            />
          ),
          notes: (
            <p>
              Take a moment to compute both numbers before locking in your choice: for <strong>R1</strong>, compare{' '}
              <MathFormula tex="n^{\log_2 4}" /> directly against <MathFormula tex="f(n) = n^2" />. For{' '}
              <strong>R2</strong>, ask whether the sum of subproblem fractions <MathFormula tex="1/4 + 2/3" /> stays
              below, equals, or exceeds <code>1</code>—and remember that the deepest branch alone does not mean every
              level is full!
            </p>
          ),
        },
      ],
    },
  ],
};
