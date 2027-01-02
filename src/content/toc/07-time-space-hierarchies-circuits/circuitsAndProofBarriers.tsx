import type { Topic } from '@/types/content';
import { Callout } from '@/components/Callout';
import { CheckQuestion, Fragment, MathFormula } from '@/primitives';
import { TimeSpaceHierarchyCircuitLab } from './labs/TimeSpaceHierarchyCircuitLab';

function ThreeBarriersSvg() {
  const barriers = [
    {
      title: '1. Relativization',
      authors: 'Baker–Gill–Solovay (1975)',
      color: 'var(--accent)',
      bg: 'var(--accent-soft)',
      border: 'var(--accent-border)',
      idea: 'Proof works identically when every TM gets an arbitrary oracle A.',
      blocks: 'Oracles A, B exist with P^A = NP^A and P^B != NP^B.',
      bypass: 'Non-relativizing arithmetization (IP = PSPACE!).',
    },
    {
      title: '2. Natural Proofs',
      authors: 'Razborov–Rudich (1994)',
      color: 'var(--purple)',
      bg: 'var(--purple-soft)',
      border: 'var(--purple-border)',
      idea: 'Circuit lower bound checks a large, efficiently computable property of truth tables.',
      blocks: 'Would break strong pseudorandom functions (PRFs / OWFs)!',
      bypass: 'Non-constructive / anti-checkable properties (Williams ACC^0).',
    },
    {
      title: '3. Algebrization',
      authors: 'Aaronson–Wigderson (2008)',
      color: 'var(--danger)',
      bg: 'var(--danger-soft)',
      border: 'var(--danger-border)',
      idea: 'Proof still holds even when oracle A is replaced by its low-degree polynomial extension Ã.',
      blocks: 'Blocks IP=PSPACE-style arithmetization from separating P vs NP!',
      bypass: 'Circuit lower bounds via algorithms (Ryan Williams) & GCT.',
    },
  ];

  return (
    <svg
      viewBox="0 0 780 248"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 780, margin: '0 auto' }}
      role="img"
      aria-label="Comparison of the three great proof barriers blocking P vs NP: Relativization, Natural Proofs, and Algebrization"
    >
      {barriers.map((b, idx) => {
        const x = 20 + idx * 252;
        return (
          <g key={b.title}>
            <rect x={x} y="16" width="236" height="216" rx="12" fill={b.bg} stroke={b.border} strokeWidth="2" />
            <text x={x + 118} y="42" fontSize="13" fontWeight="700" fill={b.color} textAnchor="middle">
              {b.title}
            </text>
            <text x={x + 118} y="60" fontSize="9.5" fontFamily="var(--font-mono)" fill="var(--text-muted)" textAnchor="middle">
              {b.authors}
            </text>
            <line x1={x + 18} y1="72" x2={x + 218} y2="72" stroke={b.border} strokeWidth="1.2" />

            <text x={x + 16} y="92" fontSize="9.5" fontWeight="700" fill="var(--text)">
              What it captures:
            </text>
            <foreignObject x={x + 16} y="96" width="204" height="40">
              <div style={{ fontSize: '10.5px', lineHeight: 1.35, color: 'var(--text-secondary)' }}>
                {b.idea}
              </div>
            </foreignObject>

            <text x={x + 16} y="146" fontSize="9.5" fontWeight="700" fill="var(--danger)">
              Why it blocks P vs NP:
            </text>
            <foreignObject x={x + 16} y="150" width="204" height="40">
              <div style={{ fontSize: '10.5px', lineHeight: 1.35, color: 'var(--text-secondary)' }}>
                {b.blocks}
              </div>
            </foreignObject>

            <text x={x + 16} y="198" fontSize="9.5" fontWeight="700" fill="var(--ok)">
              Known escape route:
            </text>
            <foreignObject x={x + 16} y="202" width="204" height="28">
              <div style={{ fontSize: '10px', lineHeight: 1.25, color: 'var(--ok)' }}>
                {b.bypass}
              </div>
            </foreignObject>
          </g>
        );
      })}
    </svg>
  );
}

export const circuitsAndProofBarriersTopic: Topic = {
  id: 'circuits-and-proof-barriers',
  number: '7.2',
  title: 'Boolean Circuit Complexity & the Three Proof Barriers',
  summary:
    'Analyze parallel hardware computation via AC^0, NC, and non-uniform P/poly; prove Karp–Lipton; explore the Savitch & Circuit interactive lab; and understand exactly why P vs NP resists Relativization, Natural Proofs, and Algebrization.',
  status: 'ready',
  sections: [
    {
      id: 'circuit-complexity-and-karp-lipton',
      number: '7.5',
      title: 'Boolean Circuit Complexity (AC^0, NC, P/poly) & Karp–Lipton',
      depth: 'internals',
      summary:
        'A circuit family {C_n} gives a custom DAG of AND/OR/NOT gates for each input size n — capturing parallel depth (NC/AC^0) and non-uniform advice strings (P/poly).',
      terms: ['AC^0', 'NC', 'P/poly', 'Switching Lemma', 'Karp–Lipton Theorem', 'Non-Uniformity'],
      slides: [
        {
          id: 'ch7-s5-primer',
          title: 'Circuit Classes: Trading Parallel Depth, Fan-In & Non-Uniformity',
          subtitle: 'One fixed circuit C_n per input length n — size = total gates, depth = longest input-to-output path',
          fragments: 2,
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, minmax(0, 1fr))', gap: '0.7rem' }}>
                <div className="panel-box" style={{ minWidth: 0, borderColor: 'var(--teal-border)' }}>
                  <div className="panel-box-title" style={{ textTransform: 'none', color: 'var(--teal)' }}>
                    AC^0 (Constant Depth)
                  </div>
                  <div style={{ fontSize: '0.8rem', color: 'var(--text-secondary)', lineHeight: 1.5 }}>
                    Poly-size, <strong>unbounded fan-in</strong> AND/OR/NOT, depth <MathFormula tex="O(1)" />. Can add two <MathFormula tex="n" />-bit numbers, yet <strong>CANNOT compute PARITY</strong> (Furst–Saxe–Sipser / Håstad 1986)!
                  </div>
                </div>
                <div className="panel-box" style={{ minWidth: 0, borderColor: 'var(--accent-border)' }}>
                  <div className="panel-box-title" style={{ textTransform: 'none', color: 'var(--accent)' }}>
                    NC (Nick&apos;s Class: Fast Parallel)
                  </div>
                  <div style={{ fontSize: '0.8rem', color: 'var(--text-secondary)', lineHeight: 1.5 }}>
                    Poly-size, fan-in 2, depth <MathFormula tex="O(\log^k n)" />. <MathFormula tex="\text{NC}^1" /> holds PARITY &amp; arithmetic; <MathFormula tex="\text{NC}^2" /> holds graph reachability &amp; matrix determinant!
                  </div>
                </div>
                <div className="panel-box" style={{ minWidth: 0, borderColor: 'var(--purple-border)' }}>
                  <div className="panel-box-title" style={{ textTransform: 'none', color: 'var(--purple)' }}>
                    P/poly (Non-Uniform Poly)
                  </div>
                  <div style={{ fontSize: '0.8rem', color: 'var(--text-secondary)', lineHeight: 1.5 }}>
                    Poly-size circuits with NO depth cap — equivalent to P plus an <em>arbitrary advice string</em> <MathFormula tex="\alpha_n" /> of length <MathFormula tex="\text{poly}(n)" />! (Even contains <strong>undecidable</strong> unary languages!)
                  </div>
                </div>
              </div>

              <Fragment index={1}>
                <div className="panel-box" style={{ borderColor: 'var(--warn-border)', background: 'var(--warn-soft)', fontSize: '0.83rem' }}>
                  <div className="panel-box-title" style={{ textTransform: 'none', color: 'var(--warn)' }}>
                    Karp–Lipton Theorem (1980): Why Small SAT Circuits Collapse PH
                  </div>
                  <div style={{ color: 'var(--text)', lineHeight: 1.5 }}>
                    <strong>If <MathFormula tex="\text{NP} \subseteq \text{P/poly}" />, then <MathFormula tex="\text{PH} = \Sigma_2^p" />!</strong>
                    <br />Proof idea: To decide a <MathFormula tex="\Pi_2^p" /> formula <MathFormula tex="\forall y \exists z\; \varphi(x, y, z)" />, guess (via outer <MathFormula tex="\exists" />) the tiny poly-size circuit <MathFormula tex="C" /> solving SAT — and use self-reducibility of SAT to <em>verify</em> <MathFormula tex="C" />&apos;s witness for every <MathFormula tex="y" /> (<MathFormula tex="\forall y" />)! Thus <MathFormula tex="\Pi_2^p \subseteq \Sigma_2^p" />, collapsing PH!
                  </div>
                </div>
              </Fragment>

              <Fragment index={2}>
                <Callout kind="production" title="Why Hardware Architects Care About NC & AC^0">
                  Carry-lookahead adders live in <strong>AC^0</strong> (constant gate delay!). Parallel prefix scans and tree reductions live in <strong>NC^1</strong> (GPU warp reductions!). That is literally circuit complexity running at 5 GHz inside every ALU.
                </Callout>
              </Fragment>
            </div>
          ),
          notes: (
            <div className="study-notes">
              <p>
                Notice the surprising quirk of <strong>non-uniformity</strong> in <MathFormula tex="\text{P/poly}" />: because each input length <MathFormula tex="n" /> is allowed a <em>completely different</em> advice string <MathFormula tex="\alpha_n" />, the unary language <MathFormula tex="U_{\text{HALT}} = \{1^n : \text{TM } M_n \text{ halts on } \varepsilon\}" /> sits in <MathFormula tex="\text{P/poly}" /> (just hardcode the 1-bit answer as advice!) even though it is <strong>undecidable</strong>!
              </p>
              <p>
                That is why complexity theorists always specify <em>log-space uniform</em> circuit families when comparing circuits directly to uniform TM classes like <MathFormula tex="\text{L}" /> or <MathFormula tex="\text{P}" />.
              </p>
            </div>
          ),
        },
        {
          id: 'ch7-s5-lab',
          title: 'Interactive Lab: Savitch O(s^2) Space & AC^0/NC Circuit Explorer',
          subtitle: 'Watch Savitch’s midpoint stack reuse crush naive DFS — then compare circuit depths for PARITY, REACH, and ADD',
          visual: <TimeSpaceHierarchyCircuitLab />,
          notes: (
            <div className="study-notes">
              <p>
                Use the <strong>Savitch simulator</strong> first: drag path length <MathFormula tex="k = 2^8 = 256" /> and notice how naive path storage explodes while Savitch&apos;s recursion stack uses only <MathFormula tex="8 \times s(n)" /> bits!
              </p>
              <p>
                Then toggle to <strong>AC^0 / NC Circuit Explorer</strong> and compare <code>PARITY in AC^0</code> (exponential blowup!) against <code>PARITY in NC^1</code> (tiny binary XOR tree of depth <MathFormula tex="\lceil \log_2 n \rceil" />).
              </p>
            </div>
          ),
        },
      ],
    },
    {
      id: 'three-proof-barriers',
      number: '7.6',
      title: 'The Three Great Proof Barriers (Relativization, Natural Proofs, Algebrization)',
      depth: 'sota',
      summary:
        'P vs NP is still open not for lack of trying — three meta-theorems prove that virtually every classical diagonalization, circuit-combinatorial, and arithmetization technique is mathematically incapable of resolving it.',
      terms: ['Relativization', 'Baker–Gill–Solovay', 'Natural Proofs', 'Razborov–Rudich', 'Algebrization', 'Williams ACC^0'],
      slides: [
        {
          id: 'ch7-s6-barriers',
          title: 'Why Classical Proof Techniques Hit Three Mathematical Walls',
          subtitle: 'Every proposed P vs NP proof must first explain which of these three barriers it breaks!',
          visual: <ThreeBarriersSvg />,
          notes: (
            <div className="study-notes">
              <p>
                Every decade, complexity theorists discovered a huge class of proof techniques — and then proved a <strong>barrier theorem</strong> showing that no proof inside that class can separate <MathFormula tex="\text{P}" /> from <MathFormula tex="\text{NP}" />:
              </p>
              <ol>
                <li><strong>Relativization (1975):</strong> Standard diagonalization (like Time Hierarchy!) treats machines as black boxes, so it still works relative to any oracle <MathFormula tex="A" />. Since <MathFormula tex="\text{P}^A = \text{NP}^A" /> for <MathFormula tex="A = \text{TQBF}" /> while <MathFormula tex="\text{P}^B \ne \text{NP}^B" /> for a diagonalized oracle <MathFormula tex="B" />, pure black-box diagonalization <em>cannot</em> settle P vs NP!</li>
                <li><strong>Natural Proofs (1994):</strong> Most known circuit lower bounds (like Håstad&apos;s Switching Lemma) show a hard function lacks a property shared by almost all random functions (<em>largeness</em>) and testable in <MathFormula tex="2^{O(n)}" /> time (<em>constructivity</em>). Razborov and Rudich proved that any &ldquo;natural&rdquo; proof separating <MathFormula tex="\text{P/poly}" /> from <MathFormula tex="\text{NP}" /> would distinguish random functions from cryptographic PRFs — <strong>breaking modern cryptography!</strong></li>
                <li><strong>Algebrization (2008):</strong> Even after <code>IP = PSPACE</code> broke relativization using low-degree polynomials, Aaronson and Wigderson showed that proofs working against algebraic oracle extensions still cannot separate P vs NP.</li>
              </ol>
            </div>
          ),
        },
        {
          id: 'ch7-s6-sota',
          title: '2024–2026 Frontier: Breaking the Barriers',
          subtitle: 'Algorithmic lower bounds, Geometric Complexity Theory, and Meta-Complexity (MCSP)',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, minmax(0, 1fr))', gap: '0.75rem' }}>
                <div className="panel-box" style={{ minWidth: 0, borderColor: 'var(--ok-border)' }}>
                  <div className="panel-box-title" style={{ textTransform: 'none', color: 'var(--ok)' }}>
                    Ryan Williams&apos;s Algorithmic Method
                  </div>
                  <div style={{ fontSize: '0.8rem', color: 'var(--text-secondary)', lineHeight: 1.55 }}>
                    Proven <strong><MathFormula tex="\text{NEXP} \not\subseteq \text{ACC}^0" /></strong> (2011/2014) by turning a <em>slightly faster-than-brute-force SAT algorithm</em> for a circuit class into a circuit lower bound! Simultaneously evades Relativization, Natural Proofs, and Algebrization!
                  </div>
                </div>
                <div className="panel-box" style={{ minWidth: 0, borderColor: 'var(--accent-border)' }}>
                  <div className="panel-box-title" style={{ textTransform: 'none', color: 'var(--accent)' }}>
                    Meta-Complexity &amp; OWF Equivalence
                  </div>
                  <div style={{ fontSize: '0.8rem', color: 'var(--text-secondary)', lineHeight: 1.55 }}>
                    Recent 2020–2026 breakthroughs (Liu–Pass, Ren–Santhanam–Wang) tightly link the existence of <strong>one-way functions (OWFs)</strong> to average-case hardness of <strong>time-bounded Kolmogorov complexity (<MathFormula tex="\text{MK}^t\text{P}" />)</strong> — unifying Chapters 6 and 7!
                  </div>
                </div>
              </div>
              <Callout kind="research" title="Sibling Boundary: Fine-Grained Complexity (SETH)">
                While <code>toc</code> studies super-polynomial separations (P vs NP, AC^0, barriers), conditional polynomial lower bounds like 3SUM, APSP, and the Strong Exponential Time Hypothesis (<code>SETH</code>) for practical algorithms belong in the <strong>Algorithms (<code>algo</code>)</strong> book.
              </Callout>
            </div>
          ),
          notes: (
            <div className="study-notes">
              <p>
                Think of how wild the Liu–Pass line of work is: <em>cryptography exists</em> (one-way functions exist) if and only if estimating <strong>time-bounded Kolmogorov complexity</strong> <MathFormula tex="K^t(x)" /> is mildly hard on average! Pure computability theory (Ch. 6), circuit complexity (Ch. 7), and real-world TLS security turned out to be three faces of the same crystal.
              </p>
            </div>
          ),
        },
        {
          id: 'ch7-s6-check',
          title: 'Final Check: The Natural Proofs Barrier',
          visual: (
            <CheckQuestion
              prompt="According to Razborov and Rudich's Natural Proofs barrier (1994), what startling consequence would follow if a 'natural' proof (large + constructive) separated P/poly from super-polynomial circuits?"
              options={[
                { id: 'a', label: 'Modern cryptography would break — no exponentially strong pseudorandom functions (PRFs) could exist!' },
                { id: 'b', label: 'The Halting Problem would become decidable.' },
                { id: 'c', label: 'Savitch’s Theorem would fail for log space.' },
                { id: 'd', label: 'Every language in PSPACE would drop into AC^0.' },
              ]}
              correctId="a"
              explanation="A natural proof efficiently recognizes a property that holds for almost all random functions (largeness) yet fails for every function in P/poly (usefulness). That very test immediately distinguishes cryptographic pseudorandom functions (which live in P/poly) from truly random functions — breaking PRFs and strong one-way functions!"
            />
          ),
          notes: (
            <div className="study-notes">
              <p>
                One of the greatest ironies in science: if strong cryptography exists (which we desperately want!), then proving <MathFormula tex="\text{P} \ne \text{NP}" /> via natural combinatorial circuit arguments is fundamentally impossible.
              </p>
            </div>
          ),
        },
      ],
    },
  ],
};
