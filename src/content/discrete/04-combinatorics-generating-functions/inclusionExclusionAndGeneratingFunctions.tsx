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

function Topic2VocabularyPrimerSvg() {
  const iepTerms = [
    { sym: '|A ∪ B|', desc: 'Inclusion–Exclusion: |A| + |B| − |A ∩ B| (fix overlap)', color: 'var(--accent)' },
    { sym: 'Dₙ', desc: 'Derangement: nobody gets their own hat/key (σ(i) ≠ i)', color: 'var(--purple)' },
    { sym: 'Surj', desc: 'Surjection (onto map): every bin gets ≥ 1 ball', color: 'var(--teal)' },
    { sym: 'S(m,n)', desc: 'Stirling #2: m labeled → n nonempty unlabeled groups', color: 'var(--ok)' },
  ];

  const gfTerms = [
    { sym: 'OGF', desc: 'A(x) = Σ aₙxⁿ — clothesline holding sequence a₀,a₁,…', color: 'var(--accent)' },
    { sym: 'x', desc: 'Formal placeholder (NOT a number to plug in/evaluate!)', color: 'var(--warn)' },
    { sym: '[xⁿ]A(x)', desc: 'Extractor: read off the number hanging on hook xⁿ (= aₙ)', color: 'var(--ok)' },
    { sym: 'EGF / Cₙ', desc: 'EGF divides by n! (labeled); Cₙ = Catalan tree counts', color: 'var(--purple)' },
  ];

  return (
    <svg
      viewBox="0 0 820 264"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 820, margin: '0 auto' }}
      role="img"
      aria-label="Plain-English vocabulary primer for Inclusion-Exclusion, derangements D_2 and D_3 hand trace, surjections, Ordinary and Exponential Generating Functions with formal indeterminate x as a clothesline, coefficient extractor, and Catalan numbers"
    >
      {/* Left: IEP, Derangements, Surjections */}
      <rect x="12" y="10" width="390" height="244" rx="10" fill="var(--bg-elevated)" stroke="var(--accent)" strokeWidth="1.6" />
      <text x="28" y="33" fontSize="11.5" fontWeight="700" fill="var(--accent)">
        A. Overlapping Sets, Derangements &amp; Onto Maps
      </text>
      <text x="28" y="49" fontSize="9.4" fill="var(--text-muted)">
        Hand-trace small n before trusting alternating formulas
      </text>

      {iepTerms.map((item, idx) => {
        const y = 60 + idx * 26;
        return (
          <g key={item.sym}>
            <rect x="24" y={y} width="64" height="21" rx="5" fill="var(--bg-subtle)" stroke="var(--border-strong)" />
            <text x="56" y={y + 14.5} textAnchor="middle" fontSize="9.6" fontWeight="700" fontFamily="var(--font-mono)" fill={item.color}>
              {item.sym}
            </text>
            <text x="98" y={y + 14.5} fontSize="9.4" fill="var(--text-secondary)">
              {item.desc}
            </text>
          </g>
        );
      })}

      {/* Mini Derangement hand-trace box */}
      <rect x="24" y="168" width="366" height="74" rx="7" fill="var(--purple-soft)" stroke="var(--purple)" strokeWidth="1.3" />
      <text x="38" y="186" fontSize="9.8" fontWeight="700" fill="var(--purple)">
        Tiny Hat-Check Trace (nobody gets own hat back):
      </text>
      <text x="38" y="204" fontSize="9.4" fontFamily="var(--font-mono)" fill="var(--text)">
        n=2: (1,2)✗  (2,1)✓  ⇒  D₂ = 1
      </text>
      <text x="38" y="220" fontSize="9.4" fontFamily="var(--font-mono)" fill="var(--text)">
        n=3: 123✗ 132✗ 213✗ 321✗ | 231✓ 312✓  ⇒  D₃ = 2
      </text>
      <text x="38" y="235" fontSize="8.9" fill="var(--text-secondary)">
        Crossed-out orders keep ≥ 1 hat at its original owner (fixed point).
      </text>

      {/* Right: Generating Function Vocabulary */}
      <rect x="418" y="10" width="390" height="244" rx="10" fill="var(--bg-elevated)" stroke="var(--ok)" strokeWidth="1.6" />
      <text x="434" y="33" fontSize="11.5" fontWeight="700" fill="var(--ok)">
        B. Generating-Function Vocabulary (Read First!)
      </text>
      <text x="434" y="49" fontSize="9.4" fill="var(--text-muted)">
        Turn whole sequences into one algebraic clothesline
      </text>

      {gfTerms.map((item, idx) => {
        const y = 60 + idx * 26;
        return (
          <g key={item.sym}>
            <rect x="430" y={y} width="72" height="21" rx="5" fill="var(--bg-subtle)" stroke="var(--border-strong)" />
            <text x="466" y={y + 14.5} textAnchor="middle" fontSize="9.3" fontWeight="700" fontFamily="var(--font-mono)" fill={item.color}>
              {item.sym}
            </text>
            <text x="512" y={y + 14.5} fontSize="9.4" fill="var(--text-secondary)">
              {item.desc}
            </text>
          </g>
        );
      })}

      {/* Clothesline illustration */}
      <rect x="430" y="168" width="366" height="74" rx="7" fill="var(--ok-soft)" stroke="var(--ok)" strokeWidth="1.3" />
      <text x="444" y="186" fontSize="9.8" fontWeight="700" fill="var(--ok)">
        The Clothesline Analogy for A(x) = a₀ + a₁x + a₂x² + a₃x³ + …
      </text>
      <line x1="454" y1="202" x2="772" y2="202" stroke="var(--ok)" strokeWidth="1.5" strokeDasharray="4 3" />
      {[
        { hook: 'x⁰', val: 'a₀=1', x: 476 },
        { hook: 'x¹', val: 'a₁=1', x: 554 },
        { hook: 'x²', val: 'a₂=2', x: 632 },
        { hook: 'x³', val: 'a₃=5', x: 710 },
      ].map((h) => (
        <g key={h.hook}>
          <rect x={h.x - 28} y="195" width="56" height="28" rx="5" fill="var(--bg-elevated)" stroke="var(--ok)" />
          <text x={h.x} y="207" textAnchor="middle" fontSize="8.6" fontFamily="var(--font-mono)" fill="var(--text-muted)">
            {h.hook}
          </text>
          <text x={h.x} y="219" textAnchor="middle" fontSize="9.2" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
            {h.val}
          </text>
        </g>
      ))}
      <text x="613" y="236" textAnchor="middle" fontSize="9" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        Read [x³]A(x) = 5 (Catalan C₃) — you never plug in x = 2!
      </text>
    </svg>
  );
}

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
        { m: 'm = 1 (1 set)', expr: '+C(1,1) = 1', net: '= 1 ✓', y: 68 },
        { m: 'm = 2 (2 sets)', expr: '+2 − 1 = 1', net: '= 1 ✓', y: 102 },
        { m: 'm = 3 (3 sets)', expr: '+3 − 3 + 1 = 1', net: '= 1 ✓', y: 136 },
        { m: 'm = 0 (0 sets)', expr: '+1(U) − 0 = 1', net: 'in ∩Āᵢ ✓', y: 170 },
      ].map((row) => (
        <g key={row.m}>
          <rect x="430" y={row.y - 12} width="360" height="26" rx="5" fill="var(--bg-subtle)" stroke="var(--border)" />
          <text x="442" y={row.y + 4} fontSize="9.6" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
            {row.m}
          </text>
          <text x="634" y={row.y + 4} textAnchor="middle" fontSize="9.6" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
            {row.expr}
          </text>
          <text x="778" y={row.y + 4} textAnchor="end" fontSize="9.6" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--ok)">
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
      parens: '()()()',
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
      parens: '()(())',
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
      parens: '(())()',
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
          id: 'iep-derangements-and-ogf-primer',
          title: 'Plain-English Primer: Overlapping Sets, Derangements & Generating Functions',
          subtitle: 'Hand-tracing hats and keys plus the clothesline analogy for formal power series before any heavy algebra',
          tag: 'Foundations · Zero-Jargon On-Ramp',
          fragments: 2,
          takeaway:
            'Inclusion–Exclusion fixes double-counting on overlapping sets, a derangement Dₙ puts zero items back in their own slot (D₂ = 1, D₃ = 2), and a generating function hangs a sequence aₙ on formal xⁿ hooks—you multiply polynomials to combine counts without ever plugging in a number for x.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.8rem' }}>
              <Topic2VocabularyPrimerSvg />
              <div className="lab-grid-2">
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box">
                    <div className="panel-box-title">1. Everyday Overlap Example: |A ∪ B|</div>
                    <p style={{ margin: 0, fontSize: '0.82rem', color: 'var(--text-secondary)' }}>
                      Suppose 10 servers run Python (<code>A</code>), 8 run Rust (<code>B</code>), and 3 run{' '}
                      <strong>both</strong> (<code>A ∩ B</code>). Simply adding <code>10 + 8 = 18</code> counts those 3
                      dual-stack servers twice! Subtracting the overlap once gives the true total:{' '}
                      <code>|A ∪ B| = 10 + 8 − 3 = 15</code>. That one fix is the entire spirit of Inclusion–Exclusion!
                    </p>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--ok-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--ok)' }}>
                      2. Why x Is a Clothesline Hook, Not a Variable
                    </div>
                    <p style={{ margin: 0, fontSize: '0.82rem', color: 'var(--text-secondary)' }}>
                      In algebra class, writing <code>f(x)</code> means plugging in <code>x = 3</code> to get a number.
                      In combinatorics, <MathFormula tex="A(x) = a_0 + a_1 x + a_2 x^2 + \dots" /> is just a{' '}
                      <strong>labeled clothesline</strong>: <MathFormula tex="a_n" /> hangs on hook{' '}
                      <MathFormula tex="x^n" />. When you multiply two polynomials, exponent addition{' '}
                      <MathFormula tex="x^i \cdot x^j = x^{i+j}" /> automatically pairs counts whose sizes sum to{' '}
                      <MathFormula tex="n" />!
                    </p>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                Before diving into alternating sums and partial fractions, take 60 seconds to read both cards in the
                diagram above aloud. Every fancy symbol in the second half of this chapter has a completely concrete,
                everyday meaning:
              </p>
              <ul>
                <li>
                  <strong>Inclusion–Exclusion (<MathFormula tex="|A \cup B|" />):</strong> When sets overlap, the Sum
                  Rule breaks because shared items get counted twice. You add individual sets, subtract double overlaps,
                  add back triple overlaps, and repeat.
                </li>
                <li>
                  <strong>Derangement (<MathFormula tex="D_n" />):</strong> Picture <MathFormula tex="n" /> guests
                  checking their hats (or keys) at a door and leaving with a random shuffle so <em>nobody</em> gets
                  their own back (<MathFormula tex="\sigma(i) \ne i" /> for every <MathFormula tex="i" />). Check the
                  purple trace box by hand: for <code>n = 2</code>, only <code>(2, 1)</code> works so{' '}
                  <MathFormula tex="D_2 = 1" />. For <code>n = 3</code>, list all <code>3! = 6</code> orders—cross off
                  the four where at least one digit stays home (<code>123, 132, 213, 321</code>) and only{' '}
                  <code>231</code> and <code>312</code> survive, so <MathFormula tex="D_3 = 2" />!
                </li>
                <li>
                  <strong>Surjection (onto map) &amp; Stirling number <MathFormula tex="S(m, n)" />:</strong> A
                  function where every target bin receives <em>at least one</em> ball (no empty bins allowed).
                </li>
                <li>
                  <strong>OGF, <MathFormula tex="[x^n]A(x)" />, EGF, and Catalan <MathFormula tex="C_n" />:</strong>{' '}
                  Look at the green clothesline at the bottom-right. Each hook <MathFormula tex="x^n" /> holds one
                  sequence term <MathFormula tex="a_n" />. The bracket notation <MathFormula tex="[x^n]A(x)" /> simply
                  asks: <em>&quot;What number is hanging on hook xⁿ?&quot;</em> Here <MathFormula tex="[x^3]A(x) = 5" />{' '}
                  reads off the Catalan count <MathFormula tex="C_3 = 5" /> binary tree shapes. Later we also peek at
                  <strong> Exponential Generating Functions (EGFs)</strong>, which hang <MathFormula tex="a_n / n!" />{' '}
                  for <em>labeled</em> objects.
                </li>
              </ul>
            </>
          ),
          terms: ['Inclusion–Exclusion Principle (IEP)', 'Derangement (Dₙ)', 'Stirling Number of the Second Kind S(m, n)'],
        },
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
                Trace the three-circle Venn diagram on the left to see why the alternating signs <code>+ − +</code>{' '}
                cancel every overlap with surgical precision. Imagine an element sitting right in the dead center—inside
                all <code>m = 3</code> sets <MathFormula tex="A_1, A_2, A_3" />:
              </p>
              <ul>
                <li>
                  Adding the three single circles (<MathFormula tex="|A_1| + |A_2| + |A_3|" />) counts it{' '}
                  <strong>+3 times</strong>.
                </li>
                <li>
                  Subtracting the three pairwise overlaps (<MathFormula tex="|A_1 \cap A_2|" />,{' '}
                  <MathFormula tex="|A_1 \cap A_3|" />, <MathFormula tex="|A_2 \cap A_3|" />) subtracts it{' '}
                  <strong>−3 times</strong> (net count drops to <code>0</code>!).
                </li>
                <li>
                  Adding back the triple intersection (<MathFormula tex="|A_1 \cap A_2 \cap A_3|" />) puts it back{' '}
                  <strong>+1 time</strong>—so the center is counted <em>exactly once</em>!
                </li>
              </ul>
              <p>
                The right-hand table proves this same miracle works for <em>any</em> number of sets{' '}
                <MathFormula tex="m" />: by the Binomial Theorem identity{' '}
                <MathFormula tex="(1 - 1)^m = 0" />, the alternating sum over all non-empty intersections containing
                that element always collapses to <code>1</code>, while an element inside <code>m = 0</code> sets survives
                with weight <code>1</code> in the complement form!
              </p>
              <p>
                Now read the bottom-right worked example to see why IEP pairs so cleanly with Stars-and-Bars. Lower
                bounds shift the origin directly, while upper bounds (<MathFormula tex="x_i \le 5" />) are flipped into
                &quot;bad violation&quot; sets <MathFormula tex="A_i : x_i \ge 6" />. Starting from{' '}
                <MathFormula tex="|U| = \binom{14}{2} = 91" /> unconstrained tuples, we subtract the 3 single-violation
                cases (<MathFormula tex="3 \times \binom{8}{2} = 84" />), add back the 3 double-violation cases where
                two variables are both <MathFormula tex="\ge 6" /> (forcing <code>(6,6,0)</code>, <code>(6,0,6)</code>,{' '}
                <code>(0,6,6)</code> = 3 tuples), and get <code>91 − 84 + 3 = 10</code> valid solutions!
              </p>
              <Callout kind="invariant" title="Number-Theoretic Preview: Euler’s Totient φ(n)">
                How many integers in <MathFormula tex="\{1, \dots, n\}" /> share no prime factor with{' '}
                <MathFormula tex="n" /> (are coprime to <MathFormula tex="n" />)? Let <MathFormula tex="A_i" /> be
                multiples of each distinct prime factor <MathFormula tex="p_i \mid n" />. Applying IEP immediately
                yields <MathFormula tex="\varphi(n) = n \prod_{p \mid n}\left(1 - \frac{1}{p}\right)" />!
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
                Walk step by step through the trace table above for <MathFormula tex="D_4" />—shuffling 4 hats so
                nobody receives their own back. Notice the wild pendulum swing on the first two rows:
              </p>
              <ul>
                <li>
                  <strong>k = 0:</strong> Start with all <MathFormula tex="4! = 24" /> possible permutations.
                </li>
                <li>
                  <strong>k = 1:</strong> Subtract all permutations where person 1 gets hat 1 (<code>3! = 6</code>),
                  person 2 gets hat 2 (<code>6</code>), person 3 gets hat 3 (<code>6</code>), and person 4 gets hat 4 (
                  <code>6</code>). Subtracting <code>24</code> slams the running sum all the way down to{' '}
                  <code>0</code>—an obvious under-count because anyone who kept <em>two or more</em> hats got subtracted
                  multiple times!
                </li>
                <li>
                  <strong>k = 2:</strong> Add back the <MathFormula tex="\binom{4}{2} = 6" /> pairs of fixed hats, each
                  leaving <code>2! = 2</code> ways for the other two guests (<code>+12</code>). Now we&apos;re up to{' '}
                  <code>12</code>.
                </li>
                <li>
                  <strong>k = 3 &amp; k = 4:</strong> Subtract the <MathFormula tex="\binom{4}{3} \cdot 1! = 4" />{' '}
                  triples (down to <code>8</code>), then add back the <code>1</code> identity permutation{' '}
                  <code>(1,2,3,4)</code> where all four stayed fixed. Final exact count: <MathFormula tex="D_4 = 9" />!
                </li>
              </ul>
              <p>
                Factoring out <code>4!</code> exposes the famous Taylor series for <MathFormula tex="e^{-1}" />:{' '}
                <MathFormula tex="1 - 1 + \frac{1}{2!} - \frac{1}{3!} + \frac{1}{4!} - \dots \approx 0.36788" />. That is
                why the probability a random shuffle is a complete derangement stays almost flat at{' '}
                <strong>36.79%</strong> whether you shuffle 10 packets or 10 million! Check the left card&apos;s
                recurrence on <code>n = 4</code> too: <MathFormula tex="D_4 = 3(D_3 + D_2) = 3(2 + 1) = 9" />.
              </p>
              <p>
                The right card reuses the exact same IEP pattern to count <strong>surjections</strong> (onto functions
                where no bin stays empty). Subtracting functions that miss bin <MathFormula tex="i" /> gives{' '}
                <MathFormula tex="\text{Surj}(m, n) = \sum_{k=0}^{n} (-1)^k \binom{n}{k}(n - k)^m" />. Dividing out
                the <MathFormula tex="n!" /> labelings of the bins defines the{' '}
                <strong>Stirling number of the second kind</strong> <MathFormula tex="S(m, n)" />: the number of ways
                to partition <MathFormula tex="m" /> labeled items into <MathFormula tex="n" /> non-empty{' '}
                <em>unlabeled</em> groups.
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
                Read the four-card <strong>OGF Dictionary</strong> above left to right—these four identities solve a
                huge fraction of counting problems by pure algebra. The leftmost card is the master key: the geometric
                series <MathFormula tex="\frac{1}{1-x} = 1 + x + x^2 + x^3 + \dots" /> hangs a <code>1</code> on every
                hook (meaning &quot;exactly 1 way to choose any count 0, 1, 2, … of items&quot;). Swapping{' '}
                <MathFormula tex="x" /> for <MathFormula tex="cx" /> multiplies each hook by <MathFormula tex="c^n" />.
                For a finite binary choice (take 0 or 1 of each item), each item contributes{' '}
                <MathFormula tex="(1 + x)" />, so <MathFormula tex="n" /> items multiply to{' '}
                <MathFormula tex="(1 + x)^n" />—producing Pascal&apos;s row of binomial coefficients!
              </p>
              <p>
                To feel polynomial multiplication (the <strong>Cauchy product</strong>) in your bones, multiply two tiny
                2-option series by hand:{' '}
                <MathFormula tex="(1 + x + x^2)(1 + x + x^2) = 1 + 2x + 3x^2 + 2x^3 + x^4" />. Look at the hook{' '}
                <MathFormula tex="x^2" />: its coefficient <code>3</code> automatically adds up all pairs of exponents
                summing to 2—namely <code>(0,2)</code>, <code>(1,1)</code>, and <code>(2,0)</code>!
              </p>
              <p>
                Now step through the bottom-left <strong>Derivation</strong> card to see Stars-and-Bars emerge without
                drawing a single star or bar: each unconstrained bin contributes <MathFormula tex="(1-x)^{-1}" />, so{' '}
                <MathFormula tex="n" /> bins give <MathFormula tex="(1-x)^{-n}" />. By{' '}
                <strong>Newton&apos;s Generalized Binomial Theorem</strong>, negative binomial coefficients simplify via{' '}
                <MathFormula tex="\binom{-n}{k}(-1)^k = \frac{(-n)(-n-1)\cdots(-n-k+1)}{k!}(-1)^k = \binom{n+k-1}{k}" />
                —every minus sign cancels cleanly! And notice the bottom-right card&apos;s shift tools: multiplying by{' '}
                <MathFormula tex="x" /> shifts a sequence right, while dividing by <MathFormula tex="1 - x" /> turns
                any sequence into its running prefix sums. Remember, these are <strong>formal power series</strong>: we
                only care about matching coefficient rules on each hook, never about whether plugging in a real number{' '}
                <MathFormula tex="x" /> would converge (even <MathFormula tex="\sum n!\,x^n" /> works formally!).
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
                Linear recurrences like Fibonacci (<MathFormula tex="F_0 = 0, F_1 = 1, F_n = F_{n-1} + F_{n-2}" />) look
                recursive forever until generating functions collapse the entire infinite sequence into one tiny
                fraction. Walk through the 4-step <strong>Derivation</strong> card on the left—paying extra attention
                to Step 1 and Step 2, where solo learners usually pause:
              </p>
              <ul>
                <li>
                  <strong>Align the sums:</strong> Multiply <MathFormula tex="F_n = F_{n-1} + F_{n-2}" /> by{' '}
                  <MathFormula tex="x^n" /> and sum over all <MathFormula tex="n \ge 2" /> (where the recurrence is
                  valid). On the left side, <MathFormula tex="\sum_{n \ge 2} F_n x^n" /> is just{' '}
                  <MathFormula tex="F(x)" /> missing its first two terms <MathFormula tex="F_0 + F_1 x = x" />.
                </li>
                <li>
                  <strong>Re-index the shifts:</strong> For <MathFormula tex="\sum_{n \ge 2} F_{n-1} x^n" />, pull out
                  one <MathFormula tex="x" /> and substitute <MathFormula tex="m = n - 1" /> to get{' '}
                  <MathFormula tex="x \sum_{m \ge 1} F_m x^m = x(F(x) - F_0) = x F(x)" />. Similarly, pulling out{' '}
                  <MathFormula tex="x^2" /> gives <MathFormula tex="x^2 F(x)" />. Solving for{' '}
                  <MathFormula tex="F(x)" /> yields the compact rational function{' '}
                  <MathFormula tex="F(x) = \frac{x}{1 - x - x^2}" />!
                </li>
                <li>
                  <strong>Split by partial fractions:</strong> Using the golden ratio{' '}
                  <MathFormula tex="\varphi = \frac{1+\sqrt{5}}{2} \approx 1.618" /> and its conjugate{' '}
                  <MathFormula tex="\psi = \frac{1-\sqrt{5}}{2} \approx -0.618" /> (which satisfy{' '}
                  <MathFormula tex="\varphi + \psi = 1" />, <MathFormula tex="\varphi\psi = -1" />, and{' '}
                  <MathFormula tex="\varphi - \psi = \sqrt{5}" />), the denominator factors into{' '}
                  <MathFormula tex="(1 - \varphi x)(1 - \psi x)" />. Check the split by putting{' '}
                  <MathFormula tex="\frac{1}{1-\varphi x} - \frac{1}{1-\psi x}" /> over a common denominator: the
                  numerator becomes <MathFormula tex="(\varphi - \psi)x = \sqrt{5}\,x" />, so dividing by{' '}
                  <MathFormula tex="\sqrt{5}" /> matches <MathFormula tex="F(x)" /> exactly!
                </li>
                <li>
                  <strong>Read off hook <MathFormula tex="x^n" />:</strong> Each fraction is a basic geometric series
                  from the OGF Dictionary, so <MathFormula tex="[x^n]F(x) = (\varphi^n - \psi^n)/\sqrt{5}" /> pops right
                  out—Binet&apos;s formula!
                </li>
              </ul>
              <p>
                Finally, study the code on the right before trusting Binet&apos;s formula in production. Standard 64-bit
                IEEE-754 floating-point numbers only store 53 bits of exact integer precision, so rounding{' '}
                <MathFormula tex="\varphi^{71}/\sqrt{5}" /> drifts off by 1 at <MathFormula tex="F_{71}" />! For exact
                large Fibonacci numbers, use the integer fast-doubling identities on lines 5–8 (only{' '}
                <MathFormula tex="O(\log n)" /> steps, zero floating-point error). More generally, any constant-coefficient
                linear recurrence turns into a rational OGF whose denominator is its reversed characteristic polynomial{' '}
                <MathFormula tex="1 - c_1 x - \dots - c_d x^d" />.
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
                Look at the top row of <strong>all 5 rooted binary trees</strong> on <code>n = 3</code> nodes. Every
                non-empty binary tree spends 1 node on the root and splits the remaining <code>2</code> nodes between
                its left subtree <MathFormula tex="T_L" /> and right subtree <MathFormula tex="T_R" />: either{' '}
                <code>(0, 2)</code> (2 trees), <code>(1, 1)</code> (1 tree), or <code>(2, 0)</code> (2 trees). Beneath
                each tree sits its exact 3-pair balanced parentheses string produced by the recursive bijection{' '}
                <code>encode(T) = &quot;(&quot; + encode(T_L) + &quot;)&quot; + encode(T_R)</code> (with{' '}
                <code>encode(Empty) = &quot;&quot;</code>)—verify each card yourself: e.g., the balanced{' '}
                <code>(1, 1)</code> tree becomes <code>(&quot;()&quot;) + &quot;()&quot; = &quot;(())()&quot;</code>,
                and the right-right chain becomes <code>&quot;()()()&quot;</code>!
              </p>
              <p>
                Now step through the bottom-left <strong>Derivation</strong> card to see how that recursive rule turns
                straight into algebra. Because picking a root adds 1 node (factor <MathFormula tex="x" />) and picking
                an ordered pair of subtrees multiplies <MathFormula tex="C(x) \cdot C(x)" />, we get the quadratic
                equation <MathFormula tex="C(x) = 1 + x\,C(x)^2" />. Solving with the standard quadratic formula gives{' '}
                <MathFormula tex="\frac{1 \pm \sqrt{1 - 4x}}{2x}" />. Why do we pick the <em>minus</em> sign? Because as{' '}
                <MathFormula tex="x \to 0" />, the plus sign blows up to <MathFormula tex="2/(2x) \to \infty" />,
                whereas the minus sign cancels the constant <code>1</code> so the limit equals{' '}
                <MathFormula tex="C_0 = 1" /> (the single empty tree)!
              </p>
              <p>
                Want a purely visual proof without square roots? <strong>André&apos;s Reflection Method</strong> counts
                all <MathFormula tex="\binom{2n}{n}" /> strings with <MathFormula tex="n" /> <code>(</code> and{' '}
                <MathFormula tex="n" /> <code>)</code>, then removes the bad ones that ever have more closing than
                opening parentheses so far. Take an invalid <code>n = 3</code> string like <code>())(()</code>: stop at
                the first dip (prefix <code>())</code>, which has two <code>)</code> vs. one <code>(</code>) and flip
                every symbol in the remaining suffix (<code>(() → ))(</code>). Joining them gives <code>())))(</code>—a
                6-character string with exactly two <code>(</code> and four <code>)</code> (<code>n − 1</code> vs.{' '}
                <code>n + 1</code>)! Because you can always find that exact first dip and flip back, this pairs bad
                strings bijectively with all <MathFormula tex="\binom{2n}{n-1}" /> imbalanced strings, leaving{' '}
                <MathFormula tex="\binom{2n}{n} - \binom{2n}{n-1} = \frac{1}{n+1}\binom{2n}{n}" />!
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
                This final conceptual slide zooms out to show how modern combinatorics and fast algorithms build directly
                on the Ordinary Generating Functions (OGFs) you just mastered.
              </p>
              <p>
                Start with Card 1: why do <strong>Exponential Generating Functions (EGFs)</strong> divide each term by{' '}
                <MathFormula tex="n!" />? When you combine two <em>labeled</em> objects of sizes <MathFormula tex="k" />{' '}
                and <MathFormula tex="n - k" />, you must also choose <em>which</em> <MathFormula tex="k" /> labels out
                of <MathFormula tex="\{1, \dots, n\}" /> go to the first object—and multiplying{' '}
                <MathFormula tex="\frac{a_k}{k!} \cdot \frac{b_{n-k}}{(n-k)!}" /> automatically produces{' '}
                <MathFormula tex="\frac{1}{n!}\binom{n}{k} a_k b_{n-k}" />! Look at derangements through that lens:
                every permutation of <MathFormula tex="n" /> labeled items splits uniquely into a set of fixed points
                (count <code>1</code> per size, so EGF <MathFormula tex="\sum x^n / n! = e^x" />) paired with a
                derangement on the remaining items (EGF <MathFormula tex="\hat{D}(x)" />). Multiplying them equals the
                EGF of <em>all</em> permutations (<MathFormula tex="\sum n! x^n / n! = \frac{1}{1-x}" />), so dividing
                by <MathFormula tex="e^x" /> immediately gives <MathFormula tex="\hat{D}(x) = e^{-x}(1 - x)^{-1}" />!
              </p>
              <p>
                Card 2 connects these algebraic recipes directly to software testing: compilers and fuzzers turn
                language grammars into generating-function equations so <strong>Boltzmann samplers</strong> can emit
                uniformly random large Abstract Syntax Trees (ASTs) in linear expected time. Finally, Card 3 solves the
                speed bottleneck: multiplying two degree-<MathFormula tex="n" /> generating polynomials term by term
                costs <MathFormula tex="O(n^2)" />, which stalls at <MathFormula tex="n = 10^6" />. Both{' '}
                <strong>FFT</strong> (complex roots of unity) and <strong>NTT</strong> (exact modular arithmetic modulo
                primes like <MathFormula tex="998244353 = 119 \cdot 2^{23} + 1" />) convert polynomials to point values
                in <MathFormula tex="O(n \log n)" />, multiply pointwise in <MathFormula tex="O(n)" />, and invert back
                in <MathFormula tex="O(n \log n)" />!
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
          subtitle: 'Predict the count at Step 1, then trace bijections, Pigeonhole collisions, IEP sums, and Catalan trees',
          tag: 'Interactive Lab · POE',
          takeaway:
            'Every counting strategy—Stars-and-Bars bijections, Pigeonhole lower bounds, Inclusion–Exclusion alternating sums, and Catalan OGF convolutions—gives an exact algebraic witness that you can verify step by step.',
          visual: <CombinatoricsGenFuncLab />,
          notes: (
            <>
              <p>
                Work through all four presets in <strong>Predict–Observe–Explain (POE)</strong> order: commit to a
                prediction at Step 1 before stepping through the structure and algebraic verification!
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
                OGF <em>is</em> the Inclusion–Exclusion alternating sum in algebraic disguise! You can even sanity-check
                the answer <code>6</code> by hand—the only sorted triples of integers <MathFormula tex="\le 4" />{' '}
                summing to 10 are <code>(4, 4, 2)</code> (3 server assignments) and <code>(4, 3, 3)</code> (3 server
                assignments), totaling <code>3 + 3 = 6</code>.
              </p>
              <p>
                With this toolkit in hand—Sum/Product/Division/Complement, Binomials &amp; Stars-and-Bars, Pigeonhole
                bounds, Inclusion–Exclusion &amp; derangements, and Ordinary/Exponential Generating Functions—you have
                every core counting engine needed for modular number theory, randomized algorithms, and recurrence
                analysis!
              </p>
            </>
          ),
        },
      ],
    },
  ],
};
