import type { Topic } from '@/types/content';
import { Callout } from '@/components/Callout';
import {
  CheckQuestion,
  CodeWalkthrough,
  Derivation,
  Fragment,
  MathFormula,
  StateTrace,
} from '@/primitives';
import { CombinatoricsGenFuncLab } from './labs/CombinatoricsGenFuncLab';

function IepVennCancellationSvg() {
  return (
    <svg
      viewBox="0 0 820 212"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 820, margin: '0 auto' }}
      role="img"
      aria-label="Three-set Inclusion Exclusion Principle Venn diagram showing exact +1, -1, +1 multiplicity cancellation"
    >
      {/* Left: 3-set Venn diagram */}
      <rect x="14" y="10" width="386" height="192" rx="10" fill="var(--bg-elevated)" stroke="var(--accent)" strokeWidth="1.6" />
      <text x="30" y="32" fontSize="11.5" fontWeight="700" fill="var(--accent)">
        A. 3-Set Multiplicity Accounting: |A₁ ∪ A₂ ∪ A₃|
      </text>

      <circle cx="164" cy="100" r="52" fill="var(--accent-soft)" fillOpacity="0.65" stroke="var(--accent)" strokeWidth="1.6" />
      <circle cx="242" cy="100" r="52" fill="var(--teal-soft)" fillOpacity="0.65" stroke="var(--teal)" strokeWidth="1.6" />
      <circle cx="203" cy="144" r="52" fill="var(--purple-soft)" fillOpacity="0.65" stroke="var(--purple)" strokeWidth="1.6" />

      <text x="128" y="88" textAnchor="middle" fontSize="10.5" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
        A₁ (+1)
      </text>
      <text x="278" y="88" textAnchor="middle" fontSize="10.5" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
        A₂ (+1)
      </text>
      <text x="203" y="180" textAnchor="middle" fontSize="10.5" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
        A₃ (+1)
      </text>
      <text x="203" y="84" textAnchor="middle" fontSize="9.5" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--danger)">
        −1
      </text>
      <text x="172" y="128" textAnchor="middle" fontSize="9.5" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--danger)">
        −1
      </text>
      <text x="234" y="128" textAnchor="middle" fontSize="9.5" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--danger)">
        −1
      </text>
      <text x="203" y="114" textAnchor="middle" fontSize="10.5" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--ok)">
        +1
      </text>

      {/* Right: Binomial cancellation table */}
      <rect x="414" y="10" width="392" height="192" rx="10" fill="var(--bg-elevated)" stroke="var(--ok)" strokeWidth="1.6" />
      <text x="430" y="32" fontSize="11.5" fontWeight="700" fill="var(--ok)">
        B. Why Every Element in m ≥ 1 Sets Is Counted Exactly 1×
      </text>
      <text x="430" y="50" fontSize="9.8" fill="var(--text-muted)">
        Net weight = Σ_{'{k=1..m}'} (−1)^(k−1) C(m, k) = 1 − (1 − 1)^m = 1
      </text>

      {[
        { m: 'm = 1 (in 1 set)', expr: '+ C(1,1) = +1', net: '= 1 ✓', y: 68 },
        { m: 'm = 2 (in 2 sets)', expr: '+ C(2,1) − C(2,2) = 2 − 1', net: '= 1 ✓', y: 102 },
        { m: 'm = 3 (in 3 sets)', expr: '+ C(3,1) − C(3,2) + C(3,3) = 3 − 3 + 1', net: '= 1 ✓', y: 136 },
        { m: 'm = 0 (in 0 sets)', expr: 'Complement: +1 (U) − 0', net: '= 1 in ∩Āᵢ ✓', y: 170 },
      ].map((row) => (
        <g key={row.m}>
          <rect x="430" y={row.y - 12} width="360" height="26" rx="5" fill="var(--bg-subtle)" stroke="var(--border)" />
          <text x="440" y={row.y + 4} fontSize="9.8" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
            {row.m}
          </text>
          <text x="646" y={row.y + 4} textAnchor="middle" fontSize="9.5" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
            {row.expr}
          </text>
          <text x="780" y={row.y + 4} textAnchor="end" fontSize="9.8" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--ok)">
            {row.net}
          </text>
        </g>
      ))}
    </svg>
  );
}

function OgfDictionarySvg() {
  const entries = [
    {
      seq: '1, 1, 1, 1, …  (aₙ = 1)',
      ogf: '1 / (1 − x)',
      meaning: 'All non-negative counts',
      tone: 'accent' as const,
    },
    {
      seq: '1, c, c², c³, …  (aₙ = cⁿ)',
      ogf: '1 / (1 − c·x)',
      meaning: 'Exponential scaling cⁿ',
      tone: 'teal' as const,
    },
    {
      seq: 'C(n,0), C(n,1), …, C(n,n)',
      ogf: '(1 + x)ⁿ',
      meaning: 'Choose 0 or 1 per item',
      tone: 'purple' as const,
    },
    {
      seq: 'C(k+n−1, k)  (k ≥ 0)',
      ogf: '1 / (1 − x)ⁿ',
      meaning: 'Stars-and-Bars / n bins',
      tone: 'ok' as const,
    },
  ];

  return (
    <svg
      viewBox="0 0 820 186"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 820, margin: '0 auto' }}
      role="img"
      aria-label="Ordinary Generating Function dictionary mapping sequence coefficients to closed-form rational expressions"
    >
      <rect x="14" y="10" width="792" height="166" rx="10" fill="var(--bg-elevated)" stroke="var(--border-strong)" strokeWidth="1.5" />
      <text x="32" y="34" fontSize="12" fontWeight="700" fill="var(--text)">
        Ordinary Generating Function (OGF) Dictionary: Sequence (aₙ) ↔ Formal Power Series A(x) = Σ aₙ xⁿ
      </text>

      {entries.map((e, idx) => {
        const x = 28 + idx * 194;
        const fill =
          e.tone === 'ok'
            ? 'var(--ok-soft)'
            : e.tone === 'teal'
            ? 'var(--teal-soft)'
            : e.tone === 'purple'
            ? 'var(--purple-soft)'
            : 'var(--accent-soft)';
        const stroke =
          e.tone === 'ok'
            ? 'var(--ok)'
            : e.tone === 'teal'
            ? 'var(--teal)'
            : e.tone === 'purple'
            ? 'var(--purple)'
            : 'var(--accent)';
        return (
          <g key={e.ogf}>
            <rect x={x} y="48" width="182" height="114" rx="8" fill={fill} stroke={stroke} strokeWidth="1.5" />
            <text x={x + 91} y="74" textAnchor="middle" fontSize="13" fontWeight="700" fontFamily="var(--font-mono)" fill={stroke}>
              {e.ogf}
            </text>
            <line x1={x + 16} y1="86" x2={x + 166} y2="86" stroke="var(--border-strong)" />
            <text x={x + 91} y="108" textAnchor="middle" fontSize="9.8" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
              {e.seq}
            </text>
            <text x={x + 91} y="136" textAnchor="middle" fontSize="9.4" fill="var(--text-secondary)">
              {e.meaning}
            </text>
          </g>
        );
      })}
    </svg>
  );
}

function CatalanStructureSvg() {
  const trees: { title: string; parens: string; edges: [number, number, number, number][]; nodes: [number, number][] }[] = [
    {
      title: 'Split (0, 2)',
      parens: '() (())',
      edges: [
        [20, 0, 34, 20],
        [34, 20, 48, 40],
      ],
      nodes: [
        [20, 0],
        [34, 20],
        [48, 40],
      ],
    },
    {
      title: 'Split (0, 2)',
      parens: '() (()())',
      edges: [
        [20, 0, 38, 20],
        [38, 20, 24, 40],
      ],
      nodes: [
        [20, 0],
        [38, 20],
        [24, 40],
      ],
    },
    {
      title: 'Split (1, 1)',
      parens: '(()) ()',
      edges: [
        [28, 0, 12, 20],
        [28, 0, 44, 20],
      ],
      nodes: [
        [28, 0],
        [12, 20],
        [44, 20],
      ],
    },
    {
      title: 'Split (2, 0)',
      parens: '((()))',
      edges: [
        [42, 0, 28, 20],
        [28, 20, 14, 40],
      ],
      nodes: [
        [42, 0],
        [28, 20],
        [14, 40],
      ],
    },
    {
      title: 'Split (2, 0)',
      parens: '(()())',
      edges: [
        [36, 0, 18, 20],
        [18, 20, 32, 40],
      ],
      nodes: [
        [36, 0],
        [18, 20],
        [32, 40],
      ],
    },
  ];

  return (
    <svg
      viewBox="0 0 820 180"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 820, margin: '0 auto' }}
      role="img"
      aria-label="All 5 Catalan binary trees with 3 nodes and their isomorphic balanced parentheses strings"
    >
      <rect x="14" y="10" width="792" height="160" rx="10" fill="var(--bg-elevated)" stroke="var(--border-strong)" strokeWidth="1.5" />
      <text x="32" y="32" fontSize="11.5" fontWeight="700" fill="var(--text)">
        All C₃ = (1/4)·C(6, 3) = 5 Rooted Binary Trees on n = 3 Nodes ↔ Balanced Parentheses
      </text>

      {trees.map((t, idx) => {
        const x = 28 + idx * 155;
        return (
          <g key={idx}>
            <rect x={x} y="44" width="142" height="112" rx="8" fill="var(--bg-subtle)" stroke="var(--accent)" strokeWidth="1.4" />
            <text x={x + 71} y="62" textAnchor="middle" fontSize="10" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--accent)">
              {t.title}
            </text>
            <g transform={`translate(${x + 42}, 76)`}>
              {t.edges.map(([x1, y1, x2, y2], eIdx) => (
                <line key={eIdx} x1={x1} y1={y1} x2={x2} y2={y2} stroke="var(--text-secondary)" strokeWidth="2" />
              ))}
              {t.nodes.map(([nx, ny], nIdx) => (
                <circle key={nIdx} cx={nx} cy={ny} r="6" fill="var(--accent-soft)" stroke="var(--accent)" strokeWidth="1.7" />
              ))}
            </g>
            <text x={x + 71} y="146" textAnchor="middle" fontSize="10" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
              {t.parens}
            </text>
          </g>
        );
      })}
    </svg>
  );
}

export const inclusionExclusionAndGeneratingFunctionsTopic: Topic = {
  id: 'inclusion-exclusion-generating-functions',
  number: '4.2',
  title: 'Inclusion–Exclusion, Derangements & Generating Functions',
  summary:
    'Cancel overlapping constraints systematically via the Inclusion–Exclusion Principle (IEP) for derangements and surjections, then encode whole recurrences as Ordinary Generating Functions (OGFs) to extract closed forms for Fibonacci and Catalan trees.',
  status: 'ready',
  sections: [
    {
      id: 'inclusion-exclusion-derangements',
      number: '4.2.1',
      title: 'Inclusion–Exclusion Principle (IEP), Derangements & Surjections',
      depth: 'concept',
      summary:
        'Count unions of overlapping sets via alternating intersection sums, prove exact cancellation with the Binomial Theorem, and solve fixed-point-free derangements Dₙ and onto functions.',
      prerequisites: ['Section 4.1.1 (Binomial Theorem & Complement Rule)'],
      terms: [
        'Inclusion–Exclusion Principle (IEP)',
        'Derangement (Dₙ)',
        'Stirling Number of the Second Kind S(m, n)',
      ],
      slides: [
        {
          id: 'inclusion-exclusion-principle',
          title: 'The Inclusion–Exclusion Principle (IEP): Exact Overlap Cancellation',
          subtitle: 'Counting unions and complements across overlapping sets by alternating intersection sizes',
          tag: 'Concept · Inclusion–Exclusion',
          fragments: 2,
          takeaway:
            'Inclusion–Exclusion alternates sums over k-fold intersections so every element lying in m ≥ 1 sets contributes Σ_{k=1..m} (−1)^(k−1) C(m, k) = 1 − (1 − 1)^m = 1 to the union, and 0 to the complement.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.8rem' }}>
              <IepVennCancellationSvg />
              <div className="lab-grid-2">
                <Fragment index={1} focusMode="highlight">
                  <Derivation
                    title="General Inclusion–Exclusion Principle (IEP) & Proof"
                    revealAllByDefault={false}
                    steps={[
                      {
                        label: 'Union Formula (n Overlapping Sets)',
                        tex: '\\left|\\bigcup_{i=1}^{n} A_i\\right| = \\sum_{k=1}^{n} (-1)^{k-1} \\sum_{1 \\le i_1 < \\dots < i_k \\le n} |A_{i_1} \\cap \\dots \\cap A_{i_k}|',
                        note: 'Add singles, subtract pairs, add triples, subtract quadruples, etc.',
                      },
                      {
                        label: 'Complement Form (Zero Violations)',
                        tex: '\\left|\\bigcap_{i=1}^{n} \\overline{A_i}\\right| = |U| - \\left|\\bigcup_{i=1}^{n} A_i\\right| = \\sum_{S \\subseteq \\{1..n\\}} (-1)^{|S|} \\left|\\bigcap_{i \\in S} A_i\\right|',
                        note: 'With S = ∅ interpreted as the full universe U.',
                      },
                      {
                        label: 'Verify Cancellation for Any Element x',
                        tex: 'x \\in m \\text{ sets} \\implies \\sum_{j=0}^{m} (-1)^j \\binom{m}{j} = (1 - 1)^m = \\begin{cases} 1 & m = 0 \\\\ 0 & m \\ge 1 \\end{cases}',
                        note: 'Only elements violating ZERO sets (m = 0) survive with weight 1!',
                      },
                    ]}
                  />
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--teal-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--teal)' }}>
                      Worked Example: Bounded Stars-and-Bars
                    </div>
                    <p style={{ margin: '0 0 0.5rem', fontSize: '0.81rem', color: 'var(--text-secondary)' }}>
                      Count integer solutions to <MathFormula tex="x_1 + x_2 + x_3 = 12" /> with{' '}
                      <MathFormula tex="0 \le x_i \le 5" />:
                    </p>
                    <div className="kv-list" style={{ fontSize: '0.8rem', gap: '0.4rem' }}>
                      <div>
                        <strong>Universe <MathFormula tex="|U|" />:</strong> <MathFormula tex="\binom{12+3-1}{2} = \binom{14}{2} = 91" />.
                      </div>
                      <div>
                        <strong>Bad set <MathFormula tex="A_i" /> (<MathFormula tex="x_i \ge 6" />):</strong>{' '}
                        <MathFormula tex="3 \times \binom{6+2}{2} = 3 \times 28 = 84" />.
                      </div>
                      <div>
                        <strong>Pair <MathFormula tex="A_i \cap A_j" /> (<MathFormula tex="x_i \ge 6, x_j \ge 6" />):</strong>{' '}
                        <MathFormula tex="3 \times \binom{0+2}{2} = 3 \times 1 = 3" />.
                      </div>
                      <div>
                        <strong>Triples:</strong> <MathFormula tex="0" /> (since <MathFormula tex="6+6+6 &gt; 12" />).
                      </div>
                      <div>
                        <strong>Result:</strong> <MathFormula tex="91 - 84 + 3 - 0 = 10" /> valid tuples!
                      </div>
                    </div>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                Notice how the <strong>Inclusion–Exclusion Principle (IEP)</strong> pairs naturally with Stars-and-Bars:
                lower bounds shift the origin directly, while upper bounds <MathFormula tex="x_i \le u_i" /> become "bad
                events" <MathFormula tex="A_i : x_i \ge u_i + 1" /> that are alternatingly added and subtracted!
              </p>
              <Callout kind="invariant" title="Number-Theoretic Preview: Euler’s Totient φ(n)">
                How many integers in <MathFormula tex="\{1, \dots, n\}" /> are coprime to <MathFormula tex="n" />? Let{' '}
                <MathFormula tex="A_i" /> be multiples of prime factor <MathFormula tex="p_i \mid n" />. Applying IEP
                immediately yields <MathFormula tex="\varphi(n) = n \prod_{p \mid n}\left(1 - \frac{1}{p}\right)" />{' '}
                (Chapter 5)!
              </Callout>
            </>
          ),
          terms: ['Inclusion–Exclusion Principle (IEP)'],
          references: [
            {
              label: 'Enumerative Combinatorics, Volume 1 (2nd ed., Ch. 2: Sieve Methods)',
              authors: 'Stanley, R. P.',
              venue: 'Cambridge University Press',
              year: 2011,
            },
            {
              label: 'Concrete Mathematics (2nd ed., §5.1–§5.3)',
              authors: 'Graham, R. L., Knuth, D. E. & Patashnik, O.',
              venue: 'Addison-Wesley',
              year: 1994,
            },
          ],
        },
        {
          id: 'derangements-and-surjections',
          title: 'Derangements (Dₙ) & Counting Surjections via Inclusion–Exclusion',
          subtitle: 'Permutations with zero fixed points (Dₙ ≈ n!/e) and onto maps from m labeled balls to n labeled bins',
          tag: 'Concept · Derangements & Surjections',
          fragments: 2,
          takeaway:
            'A derangement fixes zero elements: Dₙ = n! Σ_{k=0..n} (−1)^k / k!, converging exponentially fast to round(n!/e) ≈ 0.36788·n!; the same IEP formula counts surjections as Σ_{k=0..n} (−1)^k C(n, k) (n − k)^m.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.8rem' }}>
              <StateTrace
                title="Inclusion–Exclusion Partial Sums Computing D₄ (Permutations of {1,2,3,4} with Zero Fixed Points)"
                columns={['IEP Term', 'Cumulative D₄ Estimate', 'Combinatorial Interpretation']}
                steps={[
                  {
                    label: 'k = 0 (Universe U)',
                    summary: 'Start with all 4! = 24 permutations before removing fixed-point violations.',
                    state: {
                      'Term (-1)^k C(4,k)(4-k)!': '+ C(4,0) · 4! = +24',
                      'Running Sum': '24',
                      'D_n / n! Ratio': '1.0000',
                    },
                  },
                  {
                    label: 'k = 1 (Single Fixed Points)',
                    summary: 'Subtract C(4,1)·3! = 24 permutations fixing at least 1 position (over-subtracts pairs!).',
                    status: 'fault',
                    state: {
                      'Term (-1)^k C(4,k)(4-k)!': '- C(4,1) · 3! = -24',
                      'Running Sum': '0 (under-count!)',
                      'D_n / n! Ratio': '0.0000',
                    },
                  },
                  {
                    label: 'k = 2 (Pairs Fixed)',
                    summary: 'Add back C(4,2)·2! = 12 permutations fixing at least 2 positions.',
                    state: {
                      'Term (-1)^k C(4,k)(4-k)!': '+ C(4,2) · 2! = +12',
                      'Running Sum': '12 (over-count!)',
                      'D_n / n! Ratio': '0.5000',
                    },
                  },
                  {
                    label: 'k = 3 (Triples Fixed)',
                    summary: 'Subtract C(4,3)·1! = 4 permutations fixing at least 3 positions.',
                    state: {
                      'Term (-1)^k C(4,k)(4-k)!': '- C(4,3) · 1! = -4',
                      'Running Sum': '8',
                      'D_n / n! Ratio': '0.3333',
                    },
                  },
                  {
                    label: 'k = 4 (Identity Permutation)',
                    summary: 'Add back C(4,4)·0! = 1 identity permutation (1,2,3,4), closing exact D₄ = 9!',
                    status: 'ok',
                    state: {
                      'Term (-1)^k C(4,k)(4-k)!': '+ C(4,4) · 0! = +1',
                      'Running Sum': '9 (Exact D_4!)',
                      'D_n / n! Ratio': '0.3750 (1/e = 0.3679)',
                    },
                  },
                ]}
              />
              <div className="lab-grid-2">
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box">
                    <div className="panel-box-title">1. Derangement Recurrence &amp; <MathFormula tex="1/e" /> Law</div>
                    <p style={{ margin: 0, fontSize: '0.81rem', color: 'var(--text-secondary)' }}>
                      Recurrence: <MathFormula tex="D_n = (n - 1)(D_{n-1} + D_{n-2})" /> with <MathFormula tex="D_0=1, D_1=0" />:
                      element 1 picks any of <MathFormula tex="n-1" /> targets <MathFormula tex="j" />; either{' '}
                      <MathFormula tex="j \mapsto 1" /> (leaving <MathFormula tex="D_{n-2}" />) or <MathFormula tex="j \not\mapsto 1" />{' '}
                      (leaving <MathFormula tex="D_{n-1}" />). Note <MathFormula tex="D_n = \lfloor n!/e + 1/2 \rfloor" /> for{' '}
                      <MathFormula tex="n \ge 1" />!
                    </p>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--purple-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--purple)' }}>
                      2. Counting Surjections (Onto Functions)
                    </div>
                    <p style={{ margin: 0, fontSize: '0.81rem', color: 'var(--text-secondary)' }}>
                      Total functions <MathFormula tex="f : [m] \to [n]" /> is <MathFormula tex="n^m" />. Let{' '}
                      <MathFormula tex="A_i" /> be functions missing codomain value <MathFormula tex="i" />. By IEP:{' '}
                      <MathFormula tex="\text{Surj}(m, n) = \sum_{k=0}^{n} (-1)^k \binom{n}{k} (n - k)^m = n! \, S(m, n)" />,
                      connecting directly to <strong>Stirling numbers of the second kind</strong>{' '}
                      <MathFormula tex="S(m, n)" />!
                    </p>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                Notice the astonishing stability of random derangements: whether you shuffle 10 packets or 10 million
                packets, the probability that <em>nobody</em> stays in their original slot is virtually constant at{' '}
                <MathFormula tex="1/e \approx 36.79\%" />!
              </p>
            </>
          ),
          terms: ['Derangement (Dₙ)', 'Stirling Number of the Second Kind S(m, n)'],
        },
      ],
    },
    {
      id: 'ordinary-generating-functions',
      number: '4.2.2',
      title: 'Ordinary Generating Functions (OGFs), Fibonacci & Catalan Trees',
      depth: 'mechanism',
      summary:
        'Turn discrete sequences and recurrences into algebraic power series (Ordinary Generating Functions), solve Fibonacci via partial fractions, and derive Catalan numbers (1/(n+1))·C(2n, n) for binary trees.',
      prerequisites: [
        'Section 4.1.2 (Stars-and-Bars)',
        'Chapter 2 (Structural Induction on Binary Trees)',
      ],
      terms: [
        'Ordinary Generating Function (OGF)',
        'Cauchy Product (Convolution)',
        'Catalan Number Cₙ',
      ],
      slides: [
        {
          id: 'ordinary-generating-functions-algebra',
          title: 'Ordinary Generating Functions (OGFs): Turning Counting Into Algebra',
          subtitle: 'Encoding infinite sequences as formal power series so convolution and shifting become polynomial multiplication',
          tag: 'Mechanism · OGF Algebra',
          fragments: 2,
          takeaway:
            'An Ordinary Generating Function A(x) = Σ aₙ xⁿ encodes an entire sequence in one algebraic object: multiplying A(x)·B(x) computes the discrete convolution Σ_{k=0..n} a_k b_{n-k}, recovering Stars-and-Bars directly from [x^k](1 − x)^(-n).',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.8rem' }}>
              <OgfDictionarySvg />
              <div className="lab-grid-2">
                <Fragment index={1} focusMode="highlight">
                  <Derivation
                    title="Proving Stars-and-Bars via OGF Convolution [x^k](1 − x)^(-n)"
                    revealAllByDefault={false}
                    steps={[
                      {
                        label: 'One Unconstrained Bin Factor',
                        tex: 'B(x) = 1 + x + x^2 + x^3 + \\dots = \\frac{1}{1 - x}',
                        note: 'Exponent of x records how many items go into that bin (coefficient = 1 way each).',
                      },
                      {
                        label: 'Product Across n Labeled Bins',
                        tex: 'A(x) = \\left(\\frac{1}{1 - x}\\right)^n = (1 - x)^{-n}',
                        note: 'Multiplying n series picks (x₁, …, xₙ) summing to k via Cauchy product!',
                      },
                      {
                        label: 'Newton’s Generalized Binomial Theorem',
                        tex: '(1 - x)^{-n} = \\sum_{k=0}^{\\infty} \\binom{-n}{k}(-x)^k = \\sum_{k=0}^{\\infty} \\binom{n + k - 1}{k} x^k',
                        note: 'Extracting [x^k]A(x) reproduces C(n + k − 1, k) purely algebraically!',
                      },
                    ]}
                  />
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box">
                    <div className="panel-box-title">Core Formal Power Series Operations</div>
                    <div className="kv-list" style={{ fontSize: '0.8rem', gap: '0.45rem' }}>
                      <div>
                        <strong>Coefficient extraction:</strong> <MathFormula tex="[x^n]A(x) = a_n" />.
                      </div>
                      <div>
                        <strong>Right-shift (prepend zeros):</strong>{' '}
                        <MathFormula tex="x^m A(x) = \sum_{n \ge m} a_{n-m} x^n" />.
                      </div>
                      <div>
                        <strong>Left-shift (recurrence alignment):</strong>{' '}
                        <MathFormula tex="\frac{A(x) - a_0}{x} = \sum_{n \ge 0} a_{n+1} x^n" />.
                      </div>
                      <div>
                        <strong>Prefix sums:</strong>{' '}
                        <MathFormula tex="\frac{A(x)}{1 - x} = \sum_{n \ge 0} \left(\sum_{k=0}^n a_k\right) x^n" />{' '}
                        (multiplying by <MathFormula tex="(1-x)^{-1}" /> integrates discrete sequences!).
                      </div>
                    </div>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                Notice why generating functions are treated as <strong>formal power series</strong>: we care about the
                ring operations on coefficient sequences, not analytic convergence radii! Even if <MathFormula tex="a_n = n!" />{' '}
                diverges for every <MathFormula tex="x \ne 0" />, its generating series is still well-defined formally.
              </p>
            </>
          ),
          terms: ['Ordinary Generating Function (OGF)', 'Cauchy Product (Convolution)'],
          references: [
            {
              label: 'generatingfunctionology (3rd ed., Ch. 1–2)',
              authors: 'Wilf, H. S.',
              venue: 'A K Peters / CRC Press',
              year: 2006,
            },
          ],
        },
        {
          id: 'ogf-fibonacci-closed-form',
          title: 'Solving Recurrences via OGFs: Fibonacci & Partial Fractions',
          subtitle: 'Transforming Fₙ = Fₙ₋₁ + Fₙ₋₂ into F(x) = x / (1 − x − x²) and extracting Binet’s closed form',
          tag: 'Mechanism · Fibonacci OGF',
          fragments: 2,
          takeaway:
            'Multiplying a linear recurrence by xⁿ and summing over n ≥ 2 turns shifts into powers of x: F(x) = x / (1 − x − x²), whose partial-fraction roots yield exact Binet growth Fₙ = (φⁿ − ψⁿ)/√5.',
          visual: (
            <div className="lab-grid-2">
              <Fragment index={1} focusMode="highlight">
                <Derivation
                  title="4-Step OGF Recipe for Fibonacci (F₀=0, F₁=1)"
                  revealAllByDefault={false}
                  steps={[
                    {
                      label: 'Multiply Recurrence by xⁿ & Sum (n ≥ 2)',
                      tex: '\\sum_{n \\ge 2} F_n x^n = \\sum_{n \\ge 2} F_{n-1} x^n + \\sum_{n \\ge 2} F_{n-2} x^n',
                      note: 'Left side equals F(x) − F₀ − F₁x = F(x) − x.',
                    },
                    {
                      label: 'Factor Out x and x² Shifts',
                      tex: 'F(x) - x = x\\bigl(F(x) - F_0\\bigr) + x^2 F(x) \\implies F(x)(1 - x - x^2) = x',
                      note: 'Closed-form rational OGF: F(x) = x / (1 − x − x²).',
                    },
                    {
                      label: 'Partial Fractions with φ = (1+√5)/2, ψ = (1−√5)/2',
                      tex: 'F(x) = \\frac{1}{\\sqrt{5}}\\left(\\frac{1}{1 - \\varphi x} - \\frac{1}{1 - \\psi x}\\right)',
                      note: 'Because 1 − x − x² = (1 − φx)(1 − ψx) and φ − ψ = √5.',
                    },
                    {
                      label: 'Extract [xⁿ] via Geometric Series',
                      tex: 'F_n = [x^n]F(x) = \\frac{\\varphi^n - \\psi^n}{\\sqrt{5}} = \\operatorname{round}\\!\\left(\\frac{\\varphi^n}{\\sqrt{5}}\\right)',
                      note: 'Since |ψ| = 0.618 < 1, ψⁿ/√5 vanishes exponentially fast!',
                    },
                  ]}
                />
              </Fragment>
              <Fragment index={2} focusMode="highlight">
                <CodeWalkthrough
                  title="Exact Fibonacci: O(log n) Fast Doubling vs. IEEE-754 Binet Drift"
                  filename="fib_exact.py"
                  language="python"
                  code={`def fib_doubling(n: int) -> tuple[int, int]:
    """Return (F_n, F_{n+1}) in O(log n) exact integer arithmetic."""
    if n == 0:
        return (0, 1)
    a, b = fib_doubling(n >> 1)             # a = F_k, b = F_{k+1}
    c = a * (2 * b - a)                     # F_{2k}   = F_k (2 F_{k+1} - F_k)
    d = a * a + b * b                       # F_{2k+1} = F_k^2 + F_{k+1}^2
    return (d, c + d) if (n & 1) else (c, d)

# Pitfall: Binet in 64-bit float fails at n = 71!
# round(((1 + 5**0.5) / 2)**71 / 5**0.5) -> wrong by 1 due to 53-bit mantissa!`}
                  steps={[
                    {
                      title: '1. Matrix/Doubling Identities Avoid √5 Irrationals',
                      lines: [5, 6, 7, 8],
                      tag: 'O(log n) Exact',
                      explanation:
                        'Squaring the Fibonacci Q-matrix [[1,1],[1,0]]^k gives exact integer identities F_{2k} and F_{2k+1} with zero floating-point rounding error.',
                    },
                    {
                      title: '2. IEEE-754 Double Precision Breaks at F₇₁',
                      lines: [10, 11],
                      tag: 'Precision Pitfall',
                      explanation:
                        'F₇₁ = 308,061,521,170,129 requires ~49 bits, and intermediate φ⁷¹ rounding in 53-bit double precision drifts off the true integer—always use integer doubling or modular NTT for exact large n!',
                    },
                  ]}
                />
              </Fragment>
            </div>
          ),
          notes: (
            <>
              <p>
                Every linear homogeneous recurrence with constant coefficients{' '}
                <MathFormula tex="a_n = c_1 a_{n-1} + \dots + c_d a_{n-d}" /> yields a rational generating function{' '}
                <MathFormula tex="A(x) = P(x) / Q(x)" /> where <MathFormula tex="Q(x) = 1 - c_1 x - \dots - c_d x^d" />{' '}
                is the reversed characteristic polynomial (Chapter 9)!
              </p>
            </>
          ),
          terms: ['Ordinary Generating Function (OGF)'],
        },
        {
          id: 'catalan-numbers-ogf-and-trees',
          title: 'Catalan Numbers: Rooted Binary Trees & C(x) = 1 + x·C(x)²',
          subtitle: 'Deriving Cₙ = (1/(n+1))·C(2n, n) from recursive tree structure via the quadratic OGF equation',
          tag: 'Mechanism · Catalan Numbers',
          fragments: 2,
          takeaway:
            'Any recursive binary-split structure T = Empty | Node(T_L, T_R) obeys the quadratic OGF C(x) = 1 + x·C(x)², solving to C(x) = (1 − √(1 − 4x))/(2x) and exact Catalan counts Cₙ = (1/(n+1))·C(2n, n).',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.8rem' }}>
              <CatalanStructureSvg />
              <div className="lab-grid-2">
                <Fragment index={1} focusMode="highlight">
                  <Derivation
                    title="Deriving Cₙ = (1/(n+1))·C(2n, n) from C(x) = 1 + x·C(x)²"
                    revealAllByDefault={false}
                    steps={[
                      {
                        label: 'Symbolic Decomposition of Binary Trees',
                        tex: 'C_n = \\sum_{i=0}^{n-1} C_i C_{n-1-i} \\iff C(x) = 1 + x\\,C(x)^2',
                        note: 'Constant 1 for Empty tree (n=0); x picks root, C(x)² picks (T_L, T_R).',
                      },
                      {
                        label: 'Solve Quadratic & Pick Finite Limit at x → 0',
                        tex: 'C(x) = \\frac{1 - \\sqrt{1 - 4x}}{2x}',
                        note: 'Minus sign required so lim_{x→0} C(x) = C₀ = 1 (plus sign blows up!).',
                      },
                      {
                        label: 'Expand √(1 − 4x) via Generalized Binomial Theorem',
                        tex: '(1 - 4x)^{1/2} = 1 - \\sum_{n=0}^{\\infty} \\frac{2}{n+1}\\binom{2n}{n} x^{n+1}',
                        note: 'Simplifying the 1/2 half-integer binomials cancels powers of 2 cleanly.',
                      },
                      {
                        label: 'Divide by 2x to Extract [xⁿ]C(x)',
                        tex: 'C_n = \\frac{1}{n + 1}\\binom{2n}{n} \\sim \\frac{4^n}{n^{3/2}\\sqrt{\\pi}}',
                        note: 'First values (n=0..6): 1, 1, 2, 5, 14, 42, 132.',
                      },
                    ]}
                  />
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--teal-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--teal)' }}>
                      Four Isomorphic Catalan Interpretations in CS
                    </div>
                    <div className="kv-list" style={{ fontSize: '0.8rem', gap: '0.45rem' }}>
                      <div>
                        <strong>1. Binary Search Trees (BSTs):</strong> Exact number of distinct unlabeled BST shapes on{' '}
                        <MathFormula tex="n" /> keys.
                      </div>
                      <div>
                        <strong>2. Abstract Syntax Trees (ASTs) / Parenthesizations:</strong> Ways to fully parenthesize{' '}
                        <MathFormula tex="n + 1" /> matrix-chain operands (Matrix-Chain Dynamic Programming, DP).
                      </div>
                      <div>
                        <strong>3. Balanced Parentheses / Dyck Paths:</strong> Valid <MathFormula tex="2n" />-character
                        strings of <code>(</code> and <code>)</code> (or stack push/pop schedules of{' '}
                        <MathFormula tex="n" /> items).
                      </div>
                      <div>
                        <strong>4. Polygon Triangulations:</strong> Ways to slice a convex <MathFormula tex="(n+2)" />-gon
                        into <MathFormula tex="n" /> triangles.
                      </div>
                    </div>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                Notice also the classic <strong>André Reflection Method</strong> proof of{' '}
                <MathFormula tex="C_n = \binom{2n}{n} - \binom{2n}{n-1} = \frac{1}{n+1}\binom{2n}{n}" />: out of all{' '}
                <MathFormula tex="\binom{2n}{n}" /> strings with <MathFormula tex="n" /> <code>(</code> and{' '}
                <MathFormula tex="n" /> <code>)</code>, reflecting the prefix after the first invalid <code>)</code>{' '}
                maps invalid paths bijectively to <MathFormula tex="\binom{2n}{n-1}" /> paths with <MathFormula tex="n+1" />{' '}
                <code>)</code>s and <MathFormula tex="n-1" /> <code>(</code>s!
              </p>
            </>
          ),
          terms: ['Catalan Number Cₙ'],
          references: [
            {
              label: 'Catalan Numbers',
              authors: 'Stanley, R. P.',
              venue: 'Cambridge University Press',
              year: 2015,
            },
            {
              label: 'Analytic Combinatorics (Part A: Symbolic Method)',
              authors: 'Flajolet, P. & Sedgewick, R.',
              venue: 'Cambridge University Press',
              year: 2009,
            },
          ],
        },
        {
          id: 'check-ogf-catalan-iep',
          title: 'Diagnostic Check: Ordinary Generating Functions & Catalan Convolution',
          subtitle: 'Predict → Observe → Explain',
          tag: 'Retrieval Check · Section 4.2.2',
          takeaway:
            'In C(x) = 1 + x·C(x)², the factor x accounts for the root node and C(x)² convolves all pairs of left and right subtree sizes summing to n − 1.',
          visual: (
            <CheckQuestion
              scenario="You know the Catalan sequence starts C₀ = 1, C₁ = 1, C₂ = 2, C₃ = 5, and satisfies the structural Ordinary Generating Function (OGF) equation C(x) = 1 + x · C(x)²."
              prompt="Using coefficient extraction [x⁴]C(x) = C₀C₃ + C₁C₂ + C₂C₁ + C₃C₀ (or the closed form (1/(n+1))·C(2n, n)), how many distinct unlabeled binary trees have n = 4 nodes?"
              options={[
                {
                  id: 'a',
                  label: '12 trees',
                  detail: 'Only counts balanced splits where |T_L| and |T_R| differ by at most 1.',
                },
                {
                  id: 'b',
                  label: '16 trees',
                  detail: 'Uses 2^n instead of Catalan growth.',
                },
                {
                  id: 'c',
                  label: '14 trees',
                  detail: 'C₀C₃ + C₁C₂ + C₂C₁ + C₃C₀ = 1·5 + 1·2 + 2·1 + 5·1 = 14, matching (1/5)·C(8, 4) = 70 / 5.',
                },
                {
                  id: 'd',
                  label: '24 trees (= 4!)',
                  detail: 'Counts all labeled permutations rather than unlabeled binary tree structures.',
                },
              ]}
              correctId="c"
              explanation="Extracting [x⁴] from 1 + x·C(x)² means choosing 1 node as root and partitioning the remaining 3 nodes between left and right subtrees: (0,3), (1,2), (2,1), (3,0). Summing C₀C₃ + C₁C₂ + C₂C₁ + C₃C₀ = 5 + 2 + 2 + 5 = 14—identical to (1/(4+1))·C(8, 4) = 70 / 5 = 14!"
            />
          ),
          notes: (
            <>
              <p>
                Verify the next term as practice: <MathFormula tex="C_5 = C_0 C_4 + C_1 C_3 + C_2 C_2 + C_3 C_1 + C_4 C_0 = 14 + 5 + 4 + 5 + 14 = 42" />,
                which equals <MathFormula tex="\frac{1}{6}\binom{10}{5} = \frac{252}{6} = 42" />!
              </p>
            </>
          ),
        },
      ],
    },
    {
      id: 'egf-fft-sota-and-lab',
      number: '4.2.3',
      title: 'Exponential Generating Functions, FFT/NTT SOTA & CombinatoricsGenFuncLab',
      depth: 'sota',
      summary:
        'Scale from unlabeled OGFs to labeled Exponential Generating Functions (EGFs), Symbolic Combinatorics, and O(n log n) polynomial convolution via Fast Fourier Transform (FFT) / Number Theoretic Transform (NTT), then test your intuition in CombinatoricsGenFuncLab.',
      prerequisites: [
        'Section 4.1.3 (Pigeonhole & Collision Bounds)',
        'Section 4.2.1 (Inclusion–Exclusion & Derangements)',
        'Section 4.2.2 (Ordinary Generating Functions & Catalan Trees)',
      ],
      terms: [
        'Exponential Generating Function (EGF)',
        'Fast Fourier Transform (FFT) / Number Theoretic Transform (NTT)',
        'Symbolic Combinatorics',
      ],
      slides: [
        {
          id: 'egf-and-fft-sota',
          title: 'State of the Art: Exponential Generating Functions (EGFs) & NTT Convolution',
          subtitle: 'Labeled combinatorial species, Flajolet–Sedgewick Symbolic Combinatorics, and O(n log n) algebraic counting',
          tag: 'SOTA · EGFs & FFT/NTT',
          fragments: 3,
          takeaway:
            'Exponential Generating Functions divide aₙ by n! so product convolution handles labeled relabelings automatically (e.g., Derangements D(x) = e^(-x)/(1 − x)), while Fast Fourier / Number Theoretic Transforms (FFT/NTT) compute generating-function products up to degree 10⁶ in O(n log n) time.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.8rem' }}>
              <div className="panel-box" style={{ background: 'var(--bg-subtle)', padding: '0.55rem 0.75rem', fontSize: '0.82rem' }}>
                <strong>From OGFs to Labeled &amp; High-Degree Counting:</strong> Unlabeled trees and integer partitions
                use <strong>Ordinary Generating Functions (OGFs)</strong>; labeled graphs, permutations, and derangements
                use <strong>Exponential Generating Functions (EGFs)</strong>—and modern software multiplies degree-{' '}
                <MathFormula tex="10^6" /> series in milliseconds using fast polynomial transforms.
              </div>
              <div className="lab-grid-3">
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box">
                    <div className="panel-box-title">1. Labeled Exponential Generating Functions (EGFs)</div>
                    <p style={{ margin: 0, fontSize: '0.81rem', color: 'var(--text-secondary)' }}>
                      Define <MathFormula tex="\hat{A}(x) = \sum_{n \ge 0} a_n \frac{x^n}{n!}" />. Multiplying{' '}
                      <MathFormula tex="\hat{A}(x)\hat{B}(x)" /> introduces{' '}
                      <MathFormula tex="\binom{n}{k}" /> automatically (choosing which <MathFormula tex="k" /> labels go
                      to <MathFormula tex="A" />). Thus derangements satisfy{' '}
                      <MathFormula tex="e^x \hat{D}(x) = \frac{1}{1-x} \implies \hat{D}(x) = \frac{e^{-x}}{1-x}" />!
                    </p>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--teal-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--teal)' }}>
                      2. Symbolic Combinatorics &amp; Boltzmann Samplers
                    </div>
                    <p style={{ margin: 0, fontSize: '0.81rem', color: 'var(--text-secondary)' }}>
                      Flajolet–Sedgewick’s <strong>Symbolic Method</strong> compiles grammar constructors (<code>SEQ</code>,{' '}
                      <code>SET</code>, <code>CYC</code>) straight into OGF/EGF equations—powering{' '}
                      <strong>Boltzmann random samplers</strong> in property-based fuzzers that generate uniformly random
                      large Abstract Syntax Trees (ASTs) in <MathFormula tex="O(n)" /> expected time.
                    </p>
                  </div>
                </Fragment>
                <Fragment index={3} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--purple-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--purple)' }}>
                      3. Fast Fourier &amp; Number Theoretic Transforms (FFT / NTT)
                    </div>
                    <p style={{ margin: 0, fontSize: '0.81rem', color: 'var(--text-secondary)' }}>
                      Naive OGF multiplication takes <MathFormula tex="O(n^2)" />. Evaluating at roots of unity via{' '}
                      <strong>Fast Fourier Transform (FFT)</strong> or prime-field modular roots via{' '}
                      <strong>Number Theoretic Transform (NTT)</strong> (e.g., <MathFormula tex="p = 998244353" />)
                      computes exact convolutions in <MathFormula tex="O(n \log n)" />—also core to Zero-Knowledge proofs!
                    </p>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                Notice how cleanly the EGF identity <MathFormula tex="e^x \hat{D}(x) = \frac{1}{1-x}" /> works: every
                permutation of <MathFormula tex="n" /> elements splits uniquely into its fixed-point set (size{' '}
                <MathFormula tex="n - k" />, EGF <MathFormula tex="e^x" />) and a derangement of the remaining{' '}
                <MathFormula tex="k" /> elements (EGF <MathFormula tex="\hat{D}(x)" />)! Dividing by <MathFormula tex="e^x" />{' '}
                gives <MathFormula tex="\hat{D}(x) = e^{-x}(1-x)^{-1}" />, whose <MathFormula tex="[x^n / n!]" />{' '}
                coefficient is immediately <MathFormula tex="n! \sum_{k=0}^n (-1)^k / k!" />.
              </p>
            </>
          ),
          terms: [
            'Exponential Generating Function (EGF)',
            'Fast Fourier Transform (FFT) / Number Theoretic Transform (NTT)',
            'Symbolic Combinatorics',
          ],
          references: [
            {
              label: 'Analytic Combinatorics (Ch. I–II: Symbolic Method & EGFs)',
              authors: 'Flajolet, P. & Sedgewick, R.',
              venue: 'Cambridge University Press',
              year: 2009,
            },
            {
              label: 'Introduction to Algorithms (4th ed., Ch. 30: Polynomials and the FFT)',
              authors: 'Cormen, T. H., Leiserson, C. E., Rivest, R. L. & Stein, C.',
              venue: 'MIT Press',
              year: 2022,
            },
          ],
        },
        {
          id: 'combinatorics-genfunc-lab',
          title: 'Interactive Lab: Combinatorics & Generating Functions Explorer',
          subtitle: 'Predict the count at Step 0, then trace bijections, Pigeonhole collisions, IEP sums, and Catalan trees',
          tag: 'Interactive Lab · POE',
          takeaway:
            'Every counting strategy—Stars-and-Bars bijections, Pigeonhole lower bounds, Inclusion–Exclusion alternating sums, and Catalan OGF convolutions—gives an exact algebraic witness that you can verify step by step.',
          visual: <CombinatoricsGenFuncLab />,
          notes: (
            <>
              <p>
                Work through all four presets in <strong>Predict–Observe–Explain (POE)</strong> order: commit to a
                prediction at Step 0 before stepping through the structure and algebraic verification!
              </p>
              <ul>
                <li>
                  <strong>Preset 1 (Stars-and-Bars / OGF):</strong> Match the 7-slot star/bar witness to{' '}
                  <MathFormula tex="[x^5](1-x)^{-3} = \binom{7}{2} = 21" />.
                </li>
                <li>
                  <strong>Preset 2 (Pigeonhole Collision):</strong> Observe why 5 keys in 4 buckets guarantee load{' '}
                  <MathFormula tex="\ge \lceil 5/4 \rceil = 2" />.
                </li>
                <li>
                  <strong>Preset 3 (Derangements via IEP):</strong> Watch the alternating sum{' '}
                  <MathFormula tex="24 - 24 + 12 - 4 + 1 = 9" /> converge around <MathFormula tex="4!/e" />.
                </li>
                <li>
                  <strong>Preset 4 (Catalan Trees <MathFormula tex="C_3" />):</strong> Inspect all 5 binary trees split
                  by <MathFormula tex="(T_L, T_R)" /> sizes <MathFormula tex="(0,2), (1,1), (2,0)" />.
                </li>
              </ul>
            </>
          ),
        },
        {
          id: 'check-final-combinatorics-synthesis',
          title: 'Diagnostic Check: Synthesizing Generating Functions, IEP & Pigeonhole',
          subtitle: 'Predict → Observe → Explain across Chapter 4 counting engines',
          tag: 'Retrieval Check · Section 4.2.3',
          takeaway:
            'Choosing the right Chapter 4 engine depends on structure: OGF factors (1 + x + …) handle bounded multisets cleanly, IEP handles overlapping constraint violations, and PHP establishes hard impossibility bounds.',
          visual: (
            <CheckQuestion
              scenario="An engineer wants to count how many ways 10 identical compute jobs can be assigned to 3 servers (x₁ + x₂ + x₃ = 10) when each server has a strict cap 0 ≤ xᵢ ≤ 4 (so no server gets 5 or more jobs)."
              prompt="Which Ordinary Generating Function (OGF) coefficient and Inclusion–Exclusion Principle (IEP) calculation give the exact count?"
              options={[
                {
                  id: 'a',
                  label: '[x¹⁰](1 − x)⁻³ = C(12,2) = 66 (unbounded stars-and-bars)',
                  detail: 'Forgets the upper-bound cap xᵢ ≤ 4.',
                },
                {
                  id: 'b',
                  label: '3¹⁰ = 59,049 (labeled jobs with no server capacity cap)',
                  detail: 'Treats identical compute jobs as labeled.',
                },
                {
                  id: 'c',
                  label: '[x¹⁰]((1 − x⁴)/(1 − x))³ = C(12,2) − 3C(8,2) + 3C(4,2) = 0',
                  detail: 'Uses an off-by-one cap xᵢ ≤ 3 instead of xᵢ ≤ 4.',
                },
                {
                  id: 'd',
                  label: '[x¹⁰]((1 − x⁵)/(1 − x))³ = C(12,2) − 3C(7,2) + 3C(2,2) = 6',
                  detail: 'Both OGF expansion (1 − x⁵)³(1 − x)⁻³ and IEP over violations xᵢ ≥ 5 agree on 6!',
                },
              ]}
              correctId="d"
              explanation="Each capped server allows 0..4 jobs, represented by OGF factor (1 + x + x² + x³ + x⁴) = (1 − x⁵)/(1 − x). Cubing gives (1 − 3x⁵ + 3x¹⁰ − x¹⁵)(1 − x)⁻³. Extracting [x¹⁰] yields [x¹⁰](1−x)⁻³ − 3[x⁵](1−x)⁻³ + 3[x⁰](1−x)⁻³ = C(12,2) − 3·C(7,2) + 3·C(2,2) = 66 − 63 + 3 = 6—automatically performing the exact Inclusion–Exclusion alternating sum!"
            />
          ),
          notes: (
            <>
              <p>
                Notice that gorgeous bridge: multiplying out <MathFormula tex="(1 - x^5)^3" /> in the numerator of the
                OGF <em>is</em> the Inclusion–Exclusion alternating sum in algebraic disguise! With Chapter 4 complete,
                you are ready for Chapter 5 (Modular Number Theory &amp; Chinese Remainder Theorem), Chapter 8
                (Probabilistic Method &amp; Expander Graphs), and Chapter 9 (Recurrences &amp; Asymptotic Bounds).
              </p>
            </>
          ),
        },
      ],
    },
  ],
};
