import type { Topic } from '@/types/content';
import { Callout } from '@/components/Callout';
import {
  CheckQuestion,
  CodeWalkthrough,
  Derivation,
  Fragment,
  MathFormula,
  SequenceDiagram,
} from '@/primitives';
import { ComplexityHierarchyAndPcpLab } from './labs/ComplexityHierarchyAndPcpLab';

function PolynomialHierarchySvg() {
  return (
    <svg
      viewBox="0 0 840 218"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 840, margin: '0 auto' }}
      role="img"
      aria-label="Polynomial Hierarchy (PH) alternating Sigma and Pi levels from P at the base up to PSPACE"
    >
      <rect
        x="10"
        y="8"
        width="820"
        height="202"
        rx="10"
        fill="var(--bg-elevated)"
        stroke="var(--border-strong)"
        strokeWidth="1.4"
      />
      <text x="26" y="30" fontSize="11.5" fontWeight="700" fill="var(--text)">
        The Polynomial Hierarchy (PH): Alternating ∃ / ∀ Quantifier Levels Inside PSPACE
      </text>

      {/* Base P */}
      <rect x="330" y="162" width="180" height="36" rx="7" fill="var(--ok-soft)" stroke="var(--ok)" strokeWidth="1.6" />
      <text x="420" y="184" textAnchor="middle" fontSize="11" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--ok)">
        Δ₀ᵖ = Σ₀ᵖ = Π₀ᵖ = P
      </text>

      {/* Level 1 */}
      <rect x="140" y="114" width="230" height="36" rx="7" fill="var(--accent-soft)" stroke="var(--accent)" strokeWidth="1.5" />
      <text x="255" y="136" textAnchor="middle" fontSize="10.2" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--accent)">
        Σ₁ᵖ = NP (∃y V(x,y))
      </text>

      <rect x="470" y="114" width="230" height="36" rx="7" fill="var(--warn-soft)" stroke="var(--warn)" strokeWidth="1.5" />
      <text x="585" y="136" textAnchor="middle" fontSize="10.2" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--warn)">
        Π₁ᵖ = co-NP (∀y V(x,y))
      </text>

      {/* Level 2 */}
      <rect x="140" y="66" width="230" height="36" rx="7" fill="var(--purple-soft)" stroke="var(--purple)" strokeWidth="1.5" />
      <text x="255" y="88" textAnchor="middle" fontSize="10" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--purple)">
        Σ₂ᵖ = NP^NP (∃y ∀z V)
      </text>

      <rect x="470" y="66" width="230" height="36" rx="7" fill="var(--teal-soft)" stroke="var(--teal)" strokeWidth="1.5" />
      <text x="585" y="88" textAnchor="middle" fontSize="10" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--teal)">
        Π₂ᵖ = co-NP^NP (∀y ∃z V)
      </text>

      {/* Connectors */}
      <line x1="370" y1="162" x2="290" y2="150" stroke="var(--border-strong)" strokeWidth="1.4" />
      <line x1="470" y1="162" x2="550" y2="150" stroke="var(--border-strong)" strokeWidth="1.4" />
      <line x1="255" y1="114" x2="255" y2="102" stroke="var(--border-strong)" strokeWidth="1.4" />
      <line x1="585" y1="114" x2="585" y2="102" stroke="var(--border-strong)" strokeWidth="1.4" />
      <line x1="310" y1="114" x2="530" y2="102" stroke="var(--border)" strokeWidth="1.2" strokeDasharray="3 3" />
      <line x1="530" y1="114" x2="310" y2="102" stroke="var(--border)" strokeWidth="1.2" strokeDasharray="3 3" />

      {/* Top PH -> PSPACE */}
      <rect x="24" y="46" width="96" height="148" rx="8" fill="var(--bg-subtle)" stroke="var(--border)" />
      <text x="72" y="94" textAnchor="middle" fontSize="9.8" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
        PH = ⋃ Σ_kᵖ
      </text>
      <text x="72" y="114" textAnchor="middle" fontSize="9" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        Constant k
      </text>
      <text x="72" y="132" textAnchor="middle" fontSize="9" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        alternations
      </text>
      <text x="72" y="156" textAnchor="middle" fontSize="9.2" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--accent)">
        ⊆ PSPACE
      </text>

      <rect x="718" y="46" width="98" height="148" rx="8" fill="var(--danger-soft)" stroke="var(--danger-border)" />
      <text x="767" y="92" textAnchor="middle" fontSize="9.6" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--danger)">
        PSPACE
      </text>
      <text x="767" y="114" textAnchor="middle" fontSize="8.8" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        Poly(n)
      </text>
      <text x="767" y="130" textAnchor="middle" fontSize="8.8" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        alternations
      </text>
      <text x="767" y="154" textAnchor="middle" fontSize="8.8" fontFamily="var(--font-mono)" fill="var(--danger)">
        (TQBF)
      </text>
    </svg>
  );
}

function RandomizedTaxonomySvg() {
  return (
    <svg
      viewBox="0 0 840 198"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 840, margin: '0 auto' }}
      role="img"
      aria-label="Acceptance error thresholds for randomized complexity classes ZPP, RP, co-RP, and BPP"
    >
      <rect
        x="10"
        y="8"
        width="820"
        height="182"
        rx="10"
        fill="var(--bg-elevated)"
        stroke="var(--border-strong)"
        strokeWidth="1.4"
      />
      <text x="26" y="30" fontSize="11.5" fontWeight="700" fill="var(--text)">
        Randomized Error Guarantees: Zero-Error (ZPP), One-Sided (RP / co-RP) &amp; Two-Sided (BPP)
      </text>

      {[
        {
          cls: 'ZPP = RP ∩ co-RP',
          yes: '1 (or "?")',
          no: '0 (or "?")',
          desc: 'Las Vegas: always right, expected poly time',
          x: 24,
          tone: 'ok',
        },
        {
          cls: 'RP (1-sided YES)',
          yes: 'Pr ≥ 1/2',
          no: 'Pr = 0',
          desc: 'No false positives (e.g., Miller–Rabin compositeness)',
          x: 226,
          tone: 'teal',
        },
        {
          cls: 'co-RP (1-sided NO)',
          yes: 'Pr = 1',
          no: 'Pr ≤ 1/2',
          desc: 'No false negatives (e.g., Poly. Identity Test)',
          x: 428,
          tone: 'accent',
        },
        {
          cls: 'BPP (2-sided)',
          yes: 'Pr ≥ 2/3',
          no: 'Pr ≤ 1/3',
          desc: 'Bounded error; amplified to 2^{−k} by Chernoff',
          x: 630,
          tone: 'purple',
        },
      ].map((card) => (
        <g key={card.cls}>
          <rect
            x={card.x}
            y="48"
            width="186"
            height="128"
            rx="8"
            fill={`var(--${card.tone}-soft)`}
            stroke={`var(--${card.tone})`}
            strokeWidth="1.5"
          />
          <text
            x={card.x + 93}
            y="70"
            textAnchor="middle"
            fontSize="10.2"
            fontWeight="700"
            fontFamily="var(--font-mono)"
            fill={`var(--${card.tone})`}
          >
            {card.cls}
          </text>
          <rect x={card.x + 12} y="82" width="162" height="22" rx="4" fill="var(--bg-elevated)" stroke="var(--border)" />
          <text x={card.x + 93} y="97" textAnchor="middle" fontSize="9.2" fontFamily="var(--font-mono)" fill="var(--ok)">
            x ∈ L: {card.yes}
          </text>
          <rect x={card.x + 12} y="110" width="162" height="22" rx="4" fill="var(--bg-elevated)" stroke="var(--border)" />
          <text x={card.x + 93} y="125" textAnchor="middle" fontSize="9.2" fontFamily="var(--font-mono)" fill="var(--danger)">
            x ∉ L: {card.no}
          </text>
          <text x={card.x + 93} y="156" textAnchor="middle" fontSize="8.3" fill="var(--text-secondary)">
            {card.desc}
          </text>
        </g>
      ))}
    </svg>
  );
}

function ThreeBarriersSvg() {
  return (
    <svg
      viewBox="0 0 840 198"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 840, margin: '0 auto' }}
      role="img"
      aria-label="Three complexity proof barriers blocking P vs NP: Relativization, Natural Proofs, and Algebrization"
    >
      <rect
        x="10"
        y="8"
        width="820"
        height="182"
        rx="10"
        fill="var(--bg-elevated)"
        stroke="var(--border-strong)"
        strokeWidth="1.4"
      />
      <text x="26" y="30" fontSize="11.5" fontWeight="700" fill="var(--text)">
        The Three Formal Barriers to Proving P ≠ NP (What Any Successful Proof Must Bypass)
      </text>

      {[
        {
          title: '1. Relativization (1975)',
          who: 'Baker–Gill–Solovay',
          kills: 'Blocks: Diagonalization & TM simulation',
          why: '∃A: P^A = NP^A and ∃B: P^B ≠ NP^B',
          bypass: 'Bypass: Non-black-box inspection (IP = PSPACE)',
          x: 24,
          tone: 'accent',
        },
        {
          title: '2. Natural Proofs (1997)',
          who: 'Razborov–Rudich',
          kills: 'Blocks: Combinatorial circuit lower bounds',
          why: 'Constructive + Large + Useful ⇒ breaks PRFs!',
          bypass: 'Bypass: Non-constructive or non-large (ACC⁰)',
          x: 294,
          tone: 'warn',
        },
        {
          title: '3. Algebrization (2009)',
          who: 'Aaronson–Wigderson',
          kills: 'Blocks: Arithmetization + low-deg extensions',
          why: '∃Ã: P^Ã = NP^Ã blocks algebraic P vs NP',
          bypass: 'Bypass: Combine fast SAT algos + non-natural',
          x: 564,
          tone: 'danger',
        },
      ].map((b) => (
        <g key={b.title}>
          <rect
            x={b.x}
            y="46"
            width="252"
            height="130"
            rx="8"
            fill={`var(--${b.tone}-soft)`}
            stroke={`var(--${b.tone})`}
            strokeWidth="1.5"
          />
          <text x={b.x + 126} y="68" textAnchor="middle" fontSize="10.5" fontWeight="700" fill={`var(--${b.tone})`}>
            {b.title}
          </text>
          <text x={b.x + 126} y="84" textAnchor="middle" fontSize="9" fontFamily="var(--font-mono)" fill="var(--text-muted)">
            {b.who}
          </text>
          <rect x={b.x + 12} y="94" width="228" height="22" rx="4" fill="var(--bg-elevated)" stroke="var(--border)" />
          <text x={b.x + 126} y="109" textAnchor="middle" fontSize="8.8" fontFamily="var(--font-mono)" fill="var(--text)">
            {b.kills}
          </text>
          <rect x={b.x + 12} y="120" width="228" height="22" rx="4" fill="var(--bg-elevated)" stroke="var(--border)" />
          <text x={b.x + 126} y="135" textAnchor="middle" fontSize="8.8" fontFamily="var(--font-mono)" fill={`var(--${b.tone})`}>
            {b.why}
          </text>
          <text x={b.x + 126} y="162" textAnchor="middle" fontSize="8.8" fontWeight="600" fill="var(--ok)">
            {b.bypass}
          </text>
        </g>
      ))}
    </svg>
  );
}

function FineGrainedWebSvg() {
  return (
    <svg
      viewBox="0 0 840 208"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 840, margin: '0 auto' }}
      role="img"
      aria-label="Fine-Grained Complexity reduction web rooted at SETH, 3SUM, and APSP"
    >
      <defs>
        <marker
          id="algo12-fg-arr"
          viewBox="0 0 10 10"
          refX="8"
          refY="5"
          markerWidth="6"
          markerHeight="6"
          orient="auto"
        >
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--accent)" />
        </marker>
      </defs>

      <rect
        x="10"
        y="8"
        width="820"
        height="192"
        rx="10"
        fill="var(--bg-elevated)"
        stroke="var(--border-strong)"
        strokeWidth="1.4"
      />
      <text x="26" y="30" fontSize="11.5" fontWeight="700" fill="var(--text)">
        Fine-Grained Complexity Hypotheses: Why Polynomial Time P Isn’t Always Fast
      </text>

      {/* Column 1: SETH */}
      <rect x="24" y="48" width="252" height="138" rx="8" fill="var(--danger-soft)" stroke="var(--danger)" strokeWidth="1.5" />
      <text x="150" y="69" textAnchor="middle" fontSize="10.5" fontWeight="700" fill="var(--danger)">
        {"SETH (No O(2^{(1−δ)n}) k-SAT)"}
      </text>
      <rect x="38" y="80" width="224" height="24" rx="5" fill="var(--bg-elevated)" stroke="var(--border)" />
      <text x="150" y="96" textAnchor="middle" fontSize="9.2" fontFamily="var(--font-mono)" fill="var(--text)">
        ⇒ Orthogonal Vectors (OV): n^{'{2−o(1)}'}
      </text>
      <line x1="150" y1="104" x2="150" y2="116" stroke="var(--accent)" strokeWidth="1.5" markerEnd="url(#algo12-fg-arr)" />
      <rect x="38" y="118" width="224" height="56" rx="5" fill="var(--bg-elevated)" stroke="var(--danger-border)" />
      <text x="150" y="137" textAnchor="middle" fontSize="9.2" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--danger)">
        Edit Distance, LCS, Fréchet:
      </text>
      <text x="150" y="155" textAnchor="middle" fontSize="9" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        No O(n^{'{2−ε}'}) algo unless SETH fails!
      </text>

      {/* Column 2: 3SUM */}
      <rect x="294" y="48" width="252" height="138" rx="8" fill="var(--warn-soft)" stroke="var(--warn)" strokeWidth="1.5" />
      <text x="420" y="69" textAnchor="middle" fontSize="10.5" fontWeight="700" fill="var(--warn)">
        {"3SUM (No O(n^{2−ε}) a+b+c=0)"}
      </text>
      <rect x="308" y="84" width="224" height="90" rx="5" fill="var(--bg-elevated)" stroke="var(--warn-border)" />
      <text x="420" y="106" textAnchor="middle" fontSize="9.2" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
        Equivalences &amp; Lower Bounds:
      </text>
      <text x="420" y="126" textAnchor="middle" fontSize="9" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        • 3 collinear points (geometry)
      </text>
      <text x="420" y="144" textAnchor="middle" fontSize="9" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        • Triangle enumeration in sparse graphs
      </text>
      <text x="420" y="162" textAnchor="middle" fontSize="9" fontFamily="var(--font-mono)" fill="var(--warn)">
        • Dynamic reachability / local query
      </text>

      {/* Column 3: APSP */}
      <rect x="564" y="48" width="252" height="138" rx="8" fill="var(--purple-soft)" stroke="var(--purple)" strokeWidth="1.5" />
      <text x="690" y="69" textAnchor="middle" fontSize="10.5" fontWeight="700" fill="var(--purple)">
        {"APSP (No O(n^{3−ε}) Shortest Paths)"}
      </text>
      <rect x="578" y="84" width="224" height="90" rx="5" fill="var(--bg-elevated)" stroke="var(--purple-border)" />
      <text x="690" y="106" textAnchor="middle" fontSize="9.2" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
        Subcubic Equivalences (Vassilevska W.):
      </text>
      <text x="690" y="126" textAnchor="middle" fontSize="9" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        • (min, +) matrix multiplication
      </text>
      <text x="690" y="144" textAnchor="middle" fontSize="9" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        • Graph radius &amp; negative triangle
      </text>
      <text x="690" y="162" textAnchor="middle" fontSize="9" fontFamily="var(--font-mono)" fill="var(--purple)">
        • Second shortest path &amp; replacement
      </text>
    </svg>
  );
}

export const polynomialHierarchyBarriersPcpAndFineGrainedTopic: Topic = {
  id: 'polynomial-hierarchy-barriers-pcp-and-fine-grained',
  number: '14.2',
  title: 'Polynomial Hierarchy, Randomness, Proof Barriers, IP/PCP & Fine-Grained Complexity',
  summary:
    'Alternating Polynomial Hierarchy (PH), Karp–Lipton (NP ⊆ P/poly), Randomized classes (BPP/RP/ZPP) and Sipser–Gács–Lautemann, the 3 Barriers (Relativization, Natural Proofs, Algebrization), Shamir’s IP = PSPACE, PCP Theorem & 7/8 MAX-3SAT hardness, #P & Toda’s Theorem, Fine-Grained ETH/SETH/3SUM/APSP, 2024–2026 SOTA, and Staff applications.',
  status: 'ready',
  sections: [
    {
      id: 'ph-ppoly-and-randomized-bpp',
      number: '14.2.1',
      title: 'Polynomial Hierarchy (PH), P/poly & Randomized Complexity (BPP)',
      depth: 'mechanism',
      summary:
        'Alternating quantifier games (Σ_k^P, Π_k^P), non-uniform circuits P/poly and Karp–Lipton collapse, plus randomized BPP/RP/ZPP error amplification and Sipser–Gács–Lautemann (BPP ⊆ Σ_2^P ∩ Π_2^P).',
      prerequisites: ['Topic 14.1 (P, NP, co-NP, PSPACE, and TQBF)'],
      terms: [
        'Polynomial Hierarchy (PH)',
        'Polynomial-Size Boolean Circuits (P/poly)',
        'Karp–Lipton Theorem',
        'Bounded-Error Probabilistic Polynomial Time (BPP)',
      ],
      slides: [
        {
          id: 'polynomial-hierarchy-alternating-quantifiers',
          title: 'The Polynomial Hierarchy (PH): Alternating Quantifier Games (Σ_kᵖ, Π_kᵖ)',
          subtitle:
            'Extending Nondeterministic Polynomial Time (NP) and Complement of NP (co-NP) to constant k quantifier alternations',
          tag: 'Mechanism · Quantifier Hierarchy',
          fragments: 2,
          takeaway:
            'The Polynomial Hierarchy (PH) stacks k alternating ∃/∀ polynomial-length blocks (equivalently NP^{Σ_{k−1}^P}); any collision Σ_k^P = Π_k^P collapses all higher levels to level k.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.6rem' }}>
              <PolynomialHierarchySvg />
              <div className="lab-grid-2">
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--purple-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--purple)' }}>
                      1. Worked Example in Σ₂ᵖ: Minimum DNF Formula (MIN-DNF)
                    </div>
                    <p style={{ margin: 0, fontSize: '0.78rem', color: 'var(--text-secondary)' }}>
                      Given Disjunctive Normal Form (DNF) formula <MathFormula tex="\phi" /> and budget{' '}
                      <MathFormula tex="s" />, is there an equivalent DNF <MathFormula tex="\psi" /> of size{' '}
                      <MathFormula tex="\le s" />? Formally:{' '}
                      <MathFormula tex="\exists \psi\, (|\psi| \le s)\; \forall z \in \{0,1\}^n:\; \psi(z) = \phi(z)" />.
                      Verifying equivalence for a guessed <MathFormula tex="\psi" /> is{' '}
                      <MathFormula tex="\mathbf{co\text{-}NP}" />-complete, placing <code>MIN-DNF</code> naturally in{' '}
                      <MathFormula tex="\Sigma_2^P = \mathbf{NP}^{\mathbf{NP}}" />!
                    </p>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--accent-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--accent)' }}>
                      2. Why Level-k Collapse Flattens the Whole Tower
                    </div>
                    <p style={{ margin: 0, fontSize: '0.78rem', color: 'var(--text-secondary)' }}>
                      Suppose <MathFormula tex="\Sigma_k^P = \Pi_k^P" /> (e.g., <MathFormula tex="\mathbf{NP} = \mathbf{co\text{-}NP}" />{' '}
                      at <MathFormula tex="k=1" />). Then any <MathFormula tex="\Sigma_{k+1}^P" /> formula{' '}
                      <MathFormula tex="\exists x_1\, \Pi_k^P(x_1)" /> swaps the inner <MathFormula tex="\Pi_k^P" /> block
                      for an equivalent <MathFormula tex="\Sigma_k^P" /> block, merging adjacent{' '}
                      <MathFormula tex="\exists \exists" /> quantifiers into one and collapsing{' '}
                      <MathFormula tex="\mathbf{PH} = \Sigma_k^P" />!
                    </p>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                Contrast <MathFormula tex="\mathbf{PH}" /> with <MathFormula tex="\mathbf{PSPACE}" />: in{' '}
                <MathFormula tex="\mathbf{PH}" />, the number of quantifier alternations <MathFormula tex="k" /> is a
                fixed constant independent of input size <MathFormula tex="n" /> (so <MathFormula tex="\mathbf{PH}" /> has
                no known single complete language unless <MathFormula tex="\mathbf{PH}" /> collapses!). In{' '}
                <MathFormula tex="\mathbf{PSPACE}" /> (<code>TQBF</code>), the number of quantifiers grows linearly{' '}
                <MathFormula tex="\Theta(n)" /> with the input.
              </p>
              <Callout kind="invariant" title="Oracle Equivalence Theorem (Stockmeyer 1976)">
                Alternating bounded quantifiers match oracle towers:{' '}
                <MathFormula tex="\Sigma_k^P = \mathbf{NP}^{\Sigma_{k-1}^P}" /> and{' '}
                <MathFormula tex="\Pi_k^P = \mathbf{co\text{-}NP}^{\Sigma_{k-1}^P}" />. Thus{' '}
                <MathFormula tex="\mathbf{P} = \mathbf{NP}" /> collapses the entire hierarchy to{' '}
                <MathFormula tex="\mathbf{P}" />.
              </Callout>
            </>
          ),
          references: [
            {
              label: 'The Polynomial-Time Hierarchy',
              authors: 'Stockmeyer, L. J.',
              venue: 'Theoretical Computer Science, 3(1):1–22',
              year: 1976,
            },
          ],
        },
        {
          id: 'p-poly-circuits-and-karp-lipton',
          title: 'Non-Uniform Circuits (P/poly) & The Karp–Lipton Collapse Theorem',
          subtitle:
            'Why Polynomial-Size Boolean Circuits (P/poly) are stronger than P—yet almost certainly cannot solve NP-Complete problems',
          tag: 'Mechanism · Non-Uniform Complexity',
          fragments: 2,
          takeaway:
            'P/poly allows a custom poly(n)-gate circuit C_n per input length n (even solving undecidable unary languages!), but NP ⊆ P/poly collapses PH to Σ_2^P via SAT self-reducibility.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.6rem' }}>
              <Derivation
                title="Karp–Lipton Theorem: If NP ⊆ P/poly, Then PH = Σ₂ᵖ"
                revealAllByDefault={false}
                steps={[
                  {
                    label: 'Assume NP ⊆ P/poly',
                    tex: '\\forall n,\\; \\exists \\text{ circuit } C_n \\text{ of size } \\le n^c :\\; C_n(\\phi) = 1 \\iff \\phi \\in \\text{SAT}',
                    note: 'By SAT self-reducibility, a decider circuit C_n can be converted into a witness-finder W_n.',
                  },
                  {
                    label: 'Construct witness-finder W_n(φ)',
                    tex: '\\text{Set } x_1 = 0 \\text{ if } C_n(\\phi|_{x_1=0}) = 1,\\text{ else } x_1 = 1;\\; \\text{repeat } n \\text{ times}',
                    note: 'If C_n is honest, W_n(φ) outputs a concrete satisfying assignment a in poly(n) time!',
                  },
                  {
                    label: 'Simulate Π₂ᵖ inside Σ₂ᵖ',
                    tex: '\\forall y \\exists z\\, V(x,y,z) \\iff \\exists C_m \\; \\forall y:\\; \\text{if } C_m(y)=1,\\text{ check } V(x, y, W_m(y)) = 1',
                    note: 'Existentially guess the poly-size circuit C_m, then universally verify W_m(y) produces a real witness z!',
                  },
                  {
                    label: 'Collapse conclusion',
                    tex: '\\Pi_2^P \\subseteq \\Sigma_2^P \\implies \\mathbf{PH} = \\Sigma_2^P',
                    note: 'Since Π₂ᵖ collapses into Σ₂ᵖ, every higher level of PH collapses down to Σ₂ᵖ.',
                  },
                ]}
              />
              <div className="lab-grid-2">
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--warn-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--warn)' }}>
                      Warning: P/poly Contains Undecidable Languages!
                    </div>
                    <p style={{ margin: 0, fontSize: '0.78rem', color: 'var(--text-secondary)' }}>
                      Define <MathFormula tex="U = \{1^n : M_n \text{ halts on } \varepsilon\}" /> (unary Halting
                      Problem). A single 1-bit advice string <MathFormula tex="a_n \in \{0,1\}" /> per length{' '}
                      <MathFormula tex="n" /> gives a constant-size circuit deciding <MathFormula tex="U" />, so{' '}
                      <MathFormula tex="\mathbf{P/poly}" /> strictly contains undecidable problems!
                    </p>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--ok-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--ok)' }}>
                      Why Hardware/Circuit Lower Bounds Target P/poly
                    </div>
                    <p style={{ margin: 0, fontSize: '0.78rem', color: 'var(--text-secondary)' }}>
                      Since <MathFormula tex="\mathbf{P} \subseteq \mathbf{P/poly}" />, proving{' '}
                      <MathFormula tex="\text{SAT} \notin \mathbf{P/poly}" /> would immediately prove{' '}
                      <MathFormula tex="\mathbf{P} \neq \mathbf{NP}" />—giving theorists concrete combinatorial AND/OR/NOT
                      circuit gates to analyze instead of Turing Machine tapes.
                    </p>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                Two equivalent definitions of <MathFormula tex="\mathbf{P/poly}" />: (1) Languages decided by a family of
                Boolean circuits <MathFormula tex="\{C_n\}_{n \ge 1}" /> of polynomial size{' '}
                <MathFormula tex="|C_n| \le n^c" />; (2) Languages decided by a uniform polynomial-time TM given a{' '}
                <em>polynomial-length advice string</em> <MathFormula tex="a_n" /> depending only on input length{' '}
                <MathFormula tex="n" />.
              </p>
              <Callout kind="research" title="Kannan’s Theorem & Meyer’s Collapse">
                If <MathFormula tex="\mathbf{EXP} \subseteq \mathbf{P/poly}" />, then{' '}
                <MathFormula tex="\mathbf{EXP} = \Sigma_2^P" /> (Meyer), and Kannan (1982) proved unconditionally that{' '}
                <MathFormula tex="\Sigma_2^P \cap \Pi_2^P" /> contains languages requiring super-polynomial circuits for
                any fixed exponent <MathFormula tex="n^k" />.
              </Callout>
            </>
          ),
          references: [
            {
              label: 'Some Connections Between Nonuniform and Uniform Complexity Classes',
              authors: 'Karp, R. M., & Lipton, R. J.',
              venue: 'ACM Symposium on Theory of Computing (STOC)',
              year: 1980,
            },
          ],
        },
        {
          id: 'randomized-bpp-rp-zpp-sipser-gacs',
          title: 'Randomized Classes (BPP, RP, co-RP, ZPP) & Sipser–Gács–Lautemann',
          subtitle:
            'Zero-error vs. one-sided vs. two-sided error, Chernoff exponential amplification, and BPP ⊆ Σ₂ᵖ ∩ Π₂ᵖ',
          tag: 'Mechanism · Randomness & PH',
          fragments: 2,
          takeaway:
            'Chernoff bounds amplify Bounded-Error Probabilistic Polynomial Time (BPP) error from 1/3 to 2^{−k} in O(k) trials; Adleman puts BPP ⊆ P/poly and Sipser–Gács–Lautemann puts BPP ⊆ Σ₂ᵖ ∩ Π₂ᵖ.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.6rem' }}>
              <RandomizedTaxonomySvg />
              <div className="lab-grid-2">
                <Fragment index={1} focusMode="highlight">
                  <Derivation
                    title="Sipser–Gács–Lautemann Proof: BPP ⊆ Σ₂ᵖ ∩ Π₂ᵖ"
                    revealAllByDefault={false}
                    steps={[
                      {
                        label: 'Amplify BPP error exponentially',
                        tex: '\\Pr_r[M(x, r) \\text{ errs}] \\le 2^{-n}, \\quad |r| = m = \\text{poly}(n)',
                        note: 'Majority of O(n) independent runs shrinks error below 2^{-n} via Chernoff bound.',
                      },
                      {
                        label: 'Interpret acceptance set A_x ⊆ {0,1}^m',
                        tex: 'x \\in L \\implies |A_x| \\ge (1 - 2^{-n})2^m;\\quad x \\notin L \\implies |A_x| \\le 2^{-n} 2^m',
                        note: 'Either A_x fills almost the entire hypercube {0,1}^m, or it is exponentially tiny.',
                      },
                      {
                        label: 'Cover {0,1}^m with m XOR-translates (YES case)',
                        tex: '\\exists s_1, \\dots, s_m \\in \\{0,1\\}^m \\; \\forall r \\in \\{0,1\\}^m:\\; \\bigvee_{i=1}^m (r \\oplus s_i \\in A_x)',
                        note: 'By union bound over 2^m points, Pr[∃r missed by all m random shifts] ≤ 2^m · (2^{-n})^m < 1!',
                      },
                      {
                        label: 'NO case cannot cover {0,1}^m',
                        tex: '\\left|\\bigcup_{i=1}^m (A_x \\oplus s_i)\\right| \\le m \\cdot 2^{-n} 2^m &lt; 2^m \\implies \\mathbf{BPP} \\subseteq \\Sigma_2^P',
                        note: 'And since BPP is closed under complement, BPP ⊆ Σ₂ᵖ ∩ Π₂ᵖ!',
                      },
                    ]}
                  />
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--teal-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--teal)' }}>
                      Adleman’s Proof (BPP ⊆ P/poly) &amp; Derandomization
                    </div>
                    <p style={{ margin: '0 0 0.4rem 0', fontSize: '0.78rem', color: 'var(--text-secondary)' }}>
                      Amplify error below <MathFormula tex="2^{-(n+1)}" /> across all <MathFormula tex="2^n" /> inputs of
                      length <MathFormula tex="n" />. By the union bound,{' '}
                      <MathFormula tex="\sum_{|x|=n} \Pr[M(x, r) \text{ errs}] &lt; 2^n \cdot 2^{-(n+1)} = 1/2" />—so{' '}
                      <strong>one fixed random tape <MathFormula tex="r_n^*" /></strong> works for ALL{' '}
                      <MathFormula tex="2^n" /> inputs!
                    </p>
                    <p style={{ margin: 0, fontSize: '0.78rem', color: 'var(--text-secondary)' }}>
                      Under Impagliazzo–Wigderson (1997), hard functions in <MathFormula tex="\mathbf{E}" /> yield
                      Pseudorandom Generators (PRGs) proving <strong><MathFormula tex="\mathbf{P} = \mathbf{BPP}" /></strong>.
                    </p>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                Notice why <strong>Bounded-Error Probabilistic Polynomial Time (BPP)</strong> is the complexity-theoretic
                gold standard for feasible randomized algorithms (e.g., Polynomial Identity Testing via Schwartz–Zippel,
                streaming sketches, randomized primality before AKS). Every algorithm in{' '}
                <MathFormula tex="\mathbf{ZPP}" />, <MathFormula tex="\mathbf{RP}" />, or{' '}
                <MathFormula tex="\mathbf{co\text{-}RP}" /> automatically lies in <MathFormula tex="\mathbf{BPP}" />.
              </p>
              <Callout kind="invariant" title="Chernoff Amplification vs. RP Amplification">
                For one-sided <MathFormula tex="\mathbf{RP}" /> (no false positives), <MathFormula tex="k" /> runs
                reduce false-negative error to <MathFormula tex="2^{-k}" /> via logical OR. For two-sided{' '}
                <MathFormula tex="\mathbf{BPP}" />, majority vote across <MathFormula tex="k" /> independent runs
                gives error <MathFormula tex="\le e^{-\Omega(k)}" /> by the additive Chernoff bound.
              </Callout>
            </>
          ),
          references: [
            {
              label: 'A Time-Randomness Tradeoff for Some Problems',
              authors: 'Sipser, M.',
              venue: 'ACM Symposium on Theory of Computing (STOC)',
              year: 1983,
            },
            {
              label: 'BPP is Contained in the Polynomial Hierarchy',
              authors: 'Lautemann, C.',
              venue: 'Information Processing Letters, 17(4):215–217',
              year: 1983,
            },
          ],
        },
        {
          id: 'check-ph-bpp-karp-lipton',
          title: 'Diagnostic Check: Polynomial Hierarchy Collapse & Randomized Classes',
          subtitle: 'Predict → Observe → Explain (POE)',
          tag: 'Retrieval Check · Section 14.2.1',
          fragments: 0,
          takeaway:
            'Karp–Lipton proves NP ⊆ P/poly ⇒ PH = Σ₂ᵖ; Sipser–Gács–Lautemann places BPP inside Σ₂ᵖ ∩ Π₂ᵖ via XOR-translates.',
          visual: (
            <CheckQuestion
              scenario="A research paper proposes a deterministic polynomial-size Boolean circuit family C_n (one circuit per input length n) that solves 3-SAT, even though computing C_n itself might not be uniform."
              prompt="Which theorem immediately implies this non-uniform circuit family is unlikely to exist?"
              options={[
                {
                  id: 'a',
                  label: 'Karp–Lipton Theorem: 3-SAT ∈ P/poly implies NP ⊆ P/poly, collapsing PH down to Σ₂ᵖ',
                  detail: 'A Σ₂ᵖ machine can existentially guess C_n and universally check it via SAT self-reducibility.',
                },
                {
                  id: 'b',
                  label: 'Savitch’s Theorem: P/poly collapses PSPACE into Deterministic Logarithmic Space (L)',
                  detail: 'Savitch relates deterministic and nondeterministic space, not circuit advice.',
                },
                {
                  id: 'c',
                  label: 'Immerman–Szelepcsényi Theorem: any circuit family forces P = BPP',
                  detail: 'Immerman–Szelepcsényi proves NL = co-NL via inductive counting.',
                },
                {
                  id: 'd',
                  label: 'Ladner’s Theorem: non-uniform circuits cannot decide unary halting languages',
                  detail: 'P/poly CAN decide undecidable unary languages using 1-bit advice strings.',
                },
              ]}
              correctId="a"
              explanation="Because 3-SAT is NP-complete, 3-SAT ∈ P/poly places all of NP inside P/poly. By the Karp–Lipton Theorem, guessing the poly-size SAT circuit C_n in ∃ and verifying its witness-finding self-reducibility for all formulas in ∀ puts Π₂ᵖ ⊆ Σ₂ᵖ, collapsing the entire Polynomial Hierarchy to Σ₂ᵖ."
            />
          ),
          notes: (
            <p>
              Keep Adleman&apos;s inclusion (<MathFormula tex="\mathbf{BPP} \subseteq \mathbf{P/poly}" />) and
              Sipser–Gács–Lautemann (<MathFormula tex="\mathbf{BPP} \subseteq \Sigma_2^P \cap \Pi_2^P" />) separate in
              memory: one uses a single universal good random string as circuit advice; the other uses{' '}
              <MathFormula tex="m" /> XOR shifts to cover <MathFormula tex="\{0,1\}^m" />.
            </p>
          ),
        },
      ],
    },
    {
      id: 'three-proof-barriers',
      number: '14.2.2',
      title: 'Why P vs. NP Is Hard: Relativization, Natural Proofs & Algebrization',
      depth: 'internals',
      summary:
        'The three formal meta-theorems ruling out entire classes of P ≠ NP proof techniques: Baker–Gill–Solovay relativization, Razborov–Rudich natural proofs, and Aaronson–Wigderson algebrization.',
      prerequisites: ['Section 14.1.2 (Diagonalization)', 'Section 14.2.1 (P/poly and PH)'],
      terms: [
        'Relativization Barrier',
        'Oracle Turing Machine',
        'Natural Proofs Barrier',
        'Algebrization Barrier',
      ],
      slides: [
        {
          id: 'barrier-1-relativization-bgs',
          title: 'Barrier 1 — Relativization (Baker–Gill–Solovay 1975)',
          subtitle:
            'Why classical diagonalization and simulation proofs cannot resolve P vs. NP',
          tag: 'Internals · Barrier 1',
          fragments: 2,
          takeaway:
            'Any proof treating Turing Machines as black boxes holds identically relative to every oracle O—yet Baker–Gill–Solovay construct oracles A (P^A = NP^A) and B (P^B ≠ NP^B).',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.6rem' }}>
              <ThreeBarriersSvg />
              <div className="lab-grid-2">
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--ok-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--ok)' }}>
                      1. Oracle A Where P^A = NP^A (Set A = TQBF)
                    </div>
                    <p style={{ margin: 0, fontSize: '0.78rem', color: 'var(--text-secondary)' }}>
                      Give every machine an instantaneous oracle for <MathFormula tex="\text{TQBF}" />. Then{' '}
                      <MathFormula tex="\mathbf{PSPACE} \subseteq \mathbf{P}^{\text{TQBF}}" />. Meanwhile, an{' '}
                      <MathFormula tex="\mathbf{NP}^{\text{TQBF}}" /> machine can be simulated in{' '}
                      <MathFormula tex="\mathbf{PSPACE}" /> (poly-size certificates + poly-space evaluation of oracle
                      queries), so <MathFormula tex="\mathbf{P}^{\text{TQBF}} = \mathbf{NP}^{\text{TQBF}} = \mathbf{PSPACE}" />!
                    </p>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--danger-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--danger)' }}>
                      2. Diagonalizing Oracle B Where P^B ≠ NP^B
                    </div>
                    <p style={{ margin: 0, fontSize: '0.78rem', color: 'var(--text-secondary)' }}>
                      Define unary test language{' '}
                      <MathFormula tex="L_B = \{1^n : \exists x \in \{0,1\}^n,\; x \in B\} \in \mathbf{NP}^B" />. Walk
                      through all poly-time oracle machines <MathFormula tex="M_1, M_2, \dots" /> on larger and larger{' '}
                      <MathFormula tex="n" />: simulate <MathFormula tex="M_i^B(1^n)" /> (which queries &lt;{' '}
                      <MathFormula tex="2^n" /> strings of length <MathFormula tex="n" />), and if it rejects, plant an
                      unqueried string <MathFormula tex="x \in \{0,1\}^n" /> into <MathFormula tex="B" />!
                    </p>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                A technique <em>relativizes</em> if every step (simulation, padding, diagonalization) remains valid when
                every TM is upgraded with an arbitrary oracle tape <MathFormula tex="O" /> answered in 1 step. Notice
                that Time Hierarchy, Space Hierarchy, Savitch&apos;s Theorem, and Immerman–Szelepcsényi ALL relativize!
                Any proof of <MathFormula tex="\mathbf{P} \neq \mathbf{NP}" /> or{' '}
                <MathFormula tex="\mathbf{P} = \mathbf{NP}" /> MUST fail in at least one oracle world—meaning it must
                peek inside the concrete Boolean circuit / Cook–Levin local computation tableau of a TM!
              </p>
              <Callout kind="invariant" title="Random Oracle Separation">
                In fact, Bennett &amp; Gill (1981) showed that for a uniformly random oracle{' '}
                <MathFormula tex="R" />, <MathFormula tex="\mathbf{P}^R \neq \mathbf{NP}^R" /> with probability 1—yet
                later results proved that <code>IP = PSPACE</code> fails relative to random oracles, confirming why
                non-relativizing proofs like <code>IP = PSPACE</code> were a historic breakthrough!
              </Callout>
            </>
          ),
          references: [
            {
              label: 'Relativizations of the P =? NP Question',
              authors: 'Baker, T., Gill, J., & Solovay, R.',
              venue: 'SIAM Journal on Computing (SICOMP), 4(4):431–442',
              year: 1975,
            },
          ],
        },
        {
          id: 'barriers-2-3-natural-proofs-algebrization',
          title: 'Barriers 2 & 3 — Natural Proofs (1997) & Algebrization (2009)',
          subtitle:
            'Why both combinatorial circuit lower bounds and algebraic polynomial extensions hit provable walls',
          tag: 'Internals · Barriers 2 & 3',
          fragments: 2,
          takeaway:
            'Natural Proofs (Constructive + Large + Useful) contradict cryptographically secure Pseudorandom Functions (PRFs); Algebrization blocks proofs that survive low-degree polynomial oracle extensions Ã.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.6rem' }}>
              <Derivation
                title="Razborov–Rudich Natural Proofs Barrier (Assuming Subexponential PRFs Exist)"
                revealAllByDefault={false}
                steps={[
                  {
                    label: 'Three properties of a "Natural" circuit property 𝒞_n',
                    tex: '\\text{1. Useful } (\\mathcal{C}_n \\cap \\mathbf{P/poly} = \\emptyset),\\; \\text{2. Constructive } (\\text{poly}(2^n)\\text{ test}),\\; \\text{3. Large } (|\\mathcal{C}_n| \\ge 2^{-O(n)} 2^{2^n})',
                    note: 'Classical lower bounds (Håstad switching lemma for AC⁰, Razborov monotone/AC⁰[p]) all define a Constructive + Large property of truth tables.',
                  },
                  {
                    label: 'Feed a Pseudorandom Function (PRF) truth table to 𝒞_n',
                    tex: 'f_k \\in \\mathbf{P/poly} \\implies f_k \\notin \\mathcal{C}_n \\quad\\text{(by Usefulness)}',
                    note: 'Every key k yields a small circuit f_k, so the property 𝒞_n must output FALSE on f_k.',
                  },
                  {
                    label: 'Feed a uniformly random truth table R to 𝒞_n',
                    tex: '\\Pr_R[R \\in \\mathcal{C}_n] \\ge 2^{-O(n)} \\quad\\text{(by Largeness)}',
                    note: 'Because 𝒞_n accepts a huge fraction of random truth tables AND runs in poly(2^n) time, it distinguishes PRF from random—breaking the PRF!',
                  },
                ]}
              />
              <div className="lab-grid-2">
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--danger-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--danger)' }}>
                      Barrier 3: Algebrization (Aaronson–Wigderson 2009)
                    </div>
                    <p style={{ margin: 0, fontSize: '0.78rem', color: 'var(--text-secondary)' }}>
                      Arithmetization (<MathFormula tex="\mathbf{IP} = \mathbf{PSPACE}" />) bypassed Relativization by
                      extending Boolean functions to low-degree polynomials over finite fields. Aaronson–Wigderson
                      upgraded oracles <MathFormula tex="A" /> to <em>algebraic extensions</em>{' '}
                      <MathFormula tex="\tilde{A}" /> (polynomials of degree <MathFormula tex="n" />):{' '}
                      <MathFormula tex="\mathbf{IP} = \mathbf{PSPACE}" /> <strong>algebrizes</strong>, yet there exist
                      oracles <MathFormula tex="(A, \tilde{A})" /> with{' '}
                      <MathFormula tex="\mathbf{P}^{\tilde{A}} = \mathbf{NP}^{\tilde{A}}" /> and{' '}
                      <MathFormula tex="(B, \tilde{B})" /> with <MathFormula tex="\mathbf{NP}^B \not\subseteq \mathbf{P}^{\tilde{B}}" />!
                    </p>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--ok-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--ok)' }}>
                      What Escapes ALL Three Barriers?
                    </div>
                    <p style={{ margin: 0, fontSize: '0.78rem', color: 'var(--text-secondary)' }}>
                      A proof must simultaneously inspect non-black-box TM/circuit gates (<strong>non-relativizing</strong>),
                      avoid low-degree oracle preservation (<strong>non-algebrizing</strong>), AND violate Constructivity
                      or Largeness (<strong>non-natural</strong>)—which Ryan Williams&apos;{' '}
                      <MathFormula tex="\mathbf{NEXP} \not\subseteq \mathbf{ACC}^0" /> (Constant-Depth Modular-Counting
                      Circuits, 2011) achieved!
                    </p>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                Think of Natural Proofs as an ironic twist of modern cryptography: if modern cryptography (specifically
                exponentially hard Pseudorandom Functions, PRFs, or One-Way Functions, OWFs) is secure, then no
                &quot;natural&quot; combinatorial property of Boolean truth tables can prove{' '}
                <MathFormula tex="\mathbf{NP} \not\subseteq \mathbf{P/poly}" />! (Because Constructivity is poly in{' '}
                <MathFormula tex="2^n" />—the size of the truth table—so distinguishing <MathFormula tex="f_k" /> on
                smaller subcubes of size <MathFormula tex="2^{n^\epsilon}" /> still breaks subexponential PRFs.)
              </p>
              <Callout kind="research" title="Why Williams’ NEXP ⊈ ACC⁰ Escapes Natural Proofs">
                Ryan Williams&apos; proof-by-contradiction converts an <MathFormula tex="\text{ACC}^0" /> circuit lower
                bound into an algorithmic speedup for Circuit-SAT, then applies the Nondeterministic Time Hierarchy
                Theorem—targeting a specific hard function rather than a &quot;large&quot; set of random truth tables!
              </Callout>
            </>
          ),
          references: [
            {
              label: 'Natural Proofs',
              authors: 'Razborov, A. A., & Rudich, S.',
              venue: 'Journal of Computer and System Sciences (JCSS), 55(1):24–35',
              year: 1997,
            },
            {
              label: 'Algebrization: A New Barrier in Complexity Theory',
              authors: 'Aaronson, S., & Wigderson, A.',
              venue: 'ACM Transactions on Computation Theory (TOCT), 1(1):1–54',
              year: 2009,
            },
          ],
        },
        {
          id: 'check-three-barriers',
          title: 'Diagnostic Check: Classifying Proof Techniques Against the 3 Barriers',
          subtitle: 'Predict → Observe → Explain (POE)',
          tag: 'Retrieval Check · Section 14.2.2',
          fragments: 0,
          takeaway:
            'Relativization blocks black-box TM proofs, Natural Proofs blocks constructive+large circuit properties (assuming PRFs), and Algebrization blocks low-degree polynomial extensions.',
          visual: (
            <CheckQuestion
              scenario="A colleague proposes proving NP ⊈ P/poly by designing an O(2^{2n})-time algorithm that tests a combinatorial property 𝒫 of 2^n-bit truth tables, showing 𝒫 holds for 10% of all random functions but fails for every polynomial-size circuit."
              prompt="Which barrier immediately explains why this proof strategy would collapse modern cryptography (or fail)?"
              options={[
                {
                  id: 'a',
                  label: 'Baker–Gill–Solovay Relativization, because the algorithm only runs on unary inputs',
                  detail: 'Relativization concerns oracle Turing machines, not truth-table largeness.',
                },
                {
                  id: 'b',
                  label: 'Razborov–Rudich Natural Proofs: 𝒫 is Constructive (poly(2^n)), Large (10% of truth tables), and Useful—so 𝒫 breaks PRFs!',
                  detail: 'Any PRF in P/poly fails 𝒫 while 10% of truly random functions pass 𝒫, giving a distinguisher.',
                },
                {
                  id: 'c',
                  label: 'Savitch’s Theorem, because testing 𝒫 takes O(n²) space',
                  detail: 'Savitch’s Theorem does not forbid truth-table algorithms.',
                },
                {
                  id: 'd',
                  label: 'Karp–Lipton Theorem, because 10% largeness implies PH = P',
                  detail: 'Karp–Lipton collapses PH under NP ⊆ P/poly, not under a lower bound attempt.',
                },
              ]}
              correctId="b"
              explanation="The proposed property 𝒫 satisfies all three Natural Proof criteria: Constructivity (decidable in poly(2^n) time on the truth table), Largeness (holds for ≥ 2^{-O(n)} fraction, here 10%, of random functions), and Usefulness (excludes all P/poly circuits). By Razborov–Rudich (1997), running 𝒫 on a smaller input restriction distinguishes Pseudorandom Functions (which lie in P/poly) from random functions—contradicting standard cryptographic assumptions."
            />
          ),
          notes: (
            <p>
              Notice how the three barriers form a progression: Relativization (1975) ruled out diagonalization;
              Natural Proofs (1997) ruled out combinatorial circuit bounds; Algebrization (2009) ruled out standard
              arithmetization like <code>IP = PSPACE</code>.
            </p>
          ),
        },
      ],
    },
    {
      id: 'ip-pcp-and-counting-sharp-p',
      number: '14.2.3',
      title: 'Interactive Proofs (IP = PSPACE), PCP Theorem & Counting (#P, Toda)',
      depth: 'internals',
      summary:
        'Shamir’s IP = PSPACE via arithmetization and the Sum-Check protocol, the PCP Theorem (NP = PCP[O(log n), O(1)]) and MAX-3SAT 7/8 inapproximability, plus #P, Valiant’s Permanent, and Toda’s Theorem.',
      prerequisites: ['Section 14.1.3 (TQBF)', 'Section 14.2.1 (PH and BPP)'],
      terms: [
        'Interactive Proof (IP)',
        'Sum-Check Protocol',
        'Probabilistically Checkable Proof (PCP)',
        'Sharp-P Counting Class (#P)',
      ],
      slides: [
        {
          id: 'shamir-ip-equals-pspace-sumcheck',
          title: 'Shamir’s IP = PSPACE: Arithmetization & The Sum-Check Protocol',
          subtitle:
            'How a bounded polynomial-time randomized Verifier checks an unbounded Prover across any Polynomial Space (PSPACE) computation',
          tag: 'Internals · Interactive Proofs',
          fragments: 2,
          takeaway:
            'Arithmetizing TQBF into multilinear polynomials over a finite field 𝔽_p lets a polynomial-time verifier force an untrusted prover to commit round-by-round via the Sum-Check protocol—catching lies with Schwartz–Zippel probability ≤ d/|𝔽_p|.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.6rem' }}>
              <SequenceDiagram
                title="Worked Sum-Check Protocol over 𝔽_p (Proving ∑_{x₁,…,x_v ∈ {0,1}} g(x₁,…,x_v) = S)"
                actors={[
                  { id: 'P', label: 'Prover P', sublabel: 'Unbounded' },
                  { id: 'V', label: 'Verifier V', sublabel: 'Poly-Time + Coins' },
                ]}
                steps={[
                  {
                    from: 'P',
                    to: 'V',
                    label: 'Round 1: Send univariate g₁(X₁) of degree ≤ d',
                    detail: 'Prover claims g₁(X₁) = ∑_{x₂..x_v ∈ {0,1}} g(X₁, x₂, …, x_v). Verifier checks g₁(0) + g₁(1) ≡ S (mod p).',
                    cost: 'd+1 field elems',
                  },
                  {
                    from: 'V',
                    to: 'P',
                    label: 'Challenge r₁ ←$ 𝔽_p',
                    detail: 'If P lied (g̃₁ ≠ g₁), Schwartz–Zippel bounds agreement Pr[g̃₁(r₁) = g₁(r₁)] ≤ d / |𝔽_p|.',
                    kind: 'return',
                  },
                  {
                    from: 'P',
                    to: 'V',
                    label: 'Round i: Send g_i(X_i) for fixed r₁,…,r_{i−1}',
                    detail: 'Verifier checks g_i(0) + g_i(1) ≡ g_{i−1}(r_{i−1}) (mod p) and sends fresh random r_i ←$ 𝔽_p.',
                    cost: 'v rounds total',
                  },
                  {
                    from: 'V',
                    to: 'V',
                    label: 'Final Check: Evaluate g(r₁,…,r_v) ≡ g_v(r_v)',
                    detail: 'Total soundness error across v variables is ≤ (v · d) / |𝔽_p| ≪ 1/3 for p > 3vd.',
                    kind: 'return',
                    cost: 'O(v·d) V-time',
                  },
                ]}
              />
              <div className="lab-grid-2">
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--accent-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--accent)' }}>
                      1. Arithmetization Dictionary (Boolean → Polynomial)
                    </div>
                    <p style={{ margin: 0, fontSize: '0.78rem', color: 'var(--text-secondary)' }}>
                      Map <MathFormula tex="\neg x \mapsto (1 - x)" />,{' '}
                      <MathFormula tex="x \land y \mapsto x \cdot y" />,{' '}
                      <MathFormula tex="x \lor y \mapsto 1 - (1-x)(1-y)" />,{' '}
                      <MathFormula tex="\forall x \mapsto \prod_{x \in \{0,1\}}" />, and{' '}
                      <MathFormula tex="\exists x \mapsto \sum_{x \in \{0,1\}}" /> (or linearized{' '}
                      <MathFormula tex="\coprod" />). Notice <MathFormula tex="\text{TQBF}" /> is true iff the
                      arithmetized expression evaluates to <MathFormula tex="\neq 0" />!
                    </p>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--ok-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--ok)' }}>
                      2. Shamir’s Degree-Reduction Operator L_i (1992)
                    </div>
                    <p style={{ margin: 0, fontSize: '0.78rem', color: 'var(--text-secondary)' }}>
                      Wait: each <MathFormula tex="\forall x_i" /> (<MathFormula tex="\prod_{x_i \in \{0,1\}}" />) doubles
                      polynomial degree—across <MathFormula tex="n" /> quantifiers, degree would explode to{' '}
                      <MathFormula tex="2^n" />! Shamir inserts a linearization operator{' '}
                      <MathFormula tex="L_i(p)(x_i) = x_i p(1) + (1 - x_i) p(0)" /> after each variable so degree stays{' '}
                      <MathFormula tex="O(n)" /> on <MathFormula tex="\{0,1\}^n" />, completing{' '}
                      <MathFormula tex="\mathbf{IP} = \mathbf{PSPACE}" />!
                    </p>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                Notice the non-relativizing power of arithmetization: Lund, Fortnow, Karloff, and Nisan (1992) first
                proved <MathFormula tex="\mathbf{PH} \subseteq \mathbf{P}^{\#\mathbf{P}} \subseteq \mathbf{IP}" /> via
                Sum-Check on Permanent/<code>#SAT</code>; Adi Shamir (1992) immediately extended it to{' '}
                <MathFormula tex="\mathbf{PSPACE} \subseteq \mathbf{IP}" /> by adding the degree-reduction operator{' '}
                <MathFormula tex="L_i" /> on <code>TQBF</code> (and <MathFormula tex="\mathbf{IP} \subseteq \mathbf{PSPACE}" />{' '}
                holds by finding the optimal prover strategy via DFS in poly space!).
              </p>
              <Callout kind="invariant" title="Why Private Coins Aren’t Needed (Goldwasser–Sipser)">
                Even if the Verifier reveals every random challenge <MathFormula tex="r_i" /> publicly (Arthur–Merlin
                games <MathFormula tex="\mathbf{AM}" />), Goldwasser–Sipser proved{' '}
                <MathFormula tex="\mathbf{IP}[k] \subseteq \mathbf{AM}[k+2]" />—public coins match private coins up to
                2 rounds!
              </Callout>
            </>
          ),
          references: [
            {
              label: 'Algebraic Methods for Interactive Proof Systems',
              authors: 'Lund, C., Fortnow, L., Karloff, H., & Nisan, N.',
              venue: 'Journal of the ACM (JACM), 39(4):859–868',
              year: 1992,
            },
            {
              label: 'IP = PSPACE',
              authors: 'Shamir, A.',
              venue: 'Journal of the ACM (JACM), 39(4):869–877',
              year: 1992,
            },
          ],
        },
        {
          id: 'pcp-theorem-and-hardness-of-approx',
          title: 'The PCP Theorem & Hardness of Approximation (7/8 + ε for MAX-3SAT)',
          subtitle:
            'Probabilistically Checkable Proof (PCP): verifying any NP statement with O(log n) random bits and O(1) queried proof bits',
          tag: 'Internals · PCP & Inapproximability',
          fragments: 2,
          takeaway:
            'NP = PCP[O(log n), O(1)] turns local verification into an algebraic error-correcting code; Håstad’s 3-bit test proves beating random 7/8 on Maximum 3-Literal Satisfiability (MAX-3SAT) implies P = NP.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.6rem' }}>
              <Derivation
                title="From NP = PCP[O(log n), 3] to (7/8 + ε) Hardness of MAX-3SAT (Håstad 2001)"
                revealAllByDefault={false}
                steps={[
                  {
                    label: 'PCP Verifier parameters',
                    tex: '\\mathbf{NP} = \\mathbf{PCP}[r(n) = O(\\log n),\\; q(n) = 3]',
                    note: 'With r = c log n coins, there are only 2^{c log n} = poly(n) possible verifier random tapes!',
                  },
                  {
                    label: '3-Bit Linearity / Clause Predicate (Håstad)',
                    tex: '\\phi \\in \\text{3-SAT} \\implies \\exists \\pi:\\; \\Pr_R[V^{\\pi}(\\phi; R) = 1] = 1,\\quad \\phi \\notin \\text{3-SAT} \\implies \\forall \\pi:\\; \\Pr_R \\le \\tfrac{7}{8} + \\varepsilon',
                    note: 'Each random coin string R inspects 3 bits (a, b, c) of π and evaluates one 3-SAT clause (or 3-XOR test).',
                  },
                  {
                    label: 'Compile all poly(n) verifier tests into one MAX-3SAT instance Ψ',
                    tex: '\\phi \\in \\text{3-SAT} \\implies \\text{OPT}(\\Psi) = 100\\%,\\qquad \\phi \\notin \\text{3-SAT} \\implies \\text{OPT}(\\Psi) \\le \\tfrac{7}{8} + \\varepsilon',
                    note: 'Assigning proof bits π[j] becomes assigning Boolean variables in Ψ; every coin R emits a 3-literal clause!',
                  },
                  {
                    label: 'Inapproximability conclusion',
                    tex: '(\\tfrac{7}{8} + \\varepsilon)\\text{-approx for MAX-3SAT} \\implies \\text{decides 3-SAT} \\implies \\mathbf{P} = \\mathbf{NP}',
                    note: 'A uniformly random assignment already satisfies 7/8 of clauses—so 7/8 is tight!',
                  },
                ]}
              />
              <div className="lab-grid-2">
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--warn-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--warn)' }}>
                      1. Why Naive SAT Proofs Fail Spot-Checking
                    </div>
                    <p style={{ margin: 0, fontSize: '0.78rem', color: 'var(--text-secondary)' }}>
                      A standard 3-SAT witness fails spot-checking: flipping ONE clause out of <MathFormula tex="m" />{' '}
                      leaves <MathFormula tex="1 - 1/m" /> clauses happy, so 3 random bit reads catch an invalid proof
                      with tiny <MathFormula tex="O(1/m)" /> probability. The <strong>PCP Theorem</strong> encodes the
                      witness via low-degree / Hadamard codes + Dinur&apos;s expander gap amplification so ANY false
                      input violates a constant fraction of local checks!
                    </p>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--danger-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--danger)' }}>
                      2. Downstream Inapproximability Thresholds
                    </div>
                    <p style={{ margin: 0, fontSize: '0.78rem', color: 'var(--text-secondary)' }}>
                      Reducing from PCPs proves <strong>Set Cover</strong> cannot beat <MathFormula tex="(1 - o(1))\ln n" />,{' '}
                      <strong>Max-Clique</strong> cannot beat <MathFormula tex="n^{1-\varepsilon}" />, and{' '}
                      <strong>Unique Games Conjecture (UGC)</strong> implies our 2-approx for{' '}
                      <strong>Vertex Cover</strong> (Ch 12/13) is tight (<MathFormula tex="2 - \varepsilon" /> is hard)!
                    </p>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                Notice the two milestone proofs of the PCP Theorem: the original algebraic ALMSS proof (Arora, Lund,
                Motwani, Sudan, Szegedy 1998) composing low-degree tests with Hadamard Long Code tests, and Irit
                Dinur&apos;s combinatorial proof (2007) iteratively boosting constraint-satisfaction error gaps via
                expander graph powering and alphabet reduction.
              </p>
              <Callout kind="research" title="3-XOR vs. 3-SAT: Exact Threshold">
                Håstad (2001) actually proved <MathFormula tex="(1/2 + \varepsilon)" /> hardness for{' '}
                <code>MAX-3LIN</code> (even though <MathFormula tex="\mathbf{P}" /> solves 100%-satisfiable{' '}
                <code>3-XOR</code> via Gaussian elimination!) and <MathFormula tex="(7/8 + \varepsilon)" /> for{' '}
                <code>MAX-3SAT</code> (where 100% is NP-complete).
              </Callout>
            </>
          ),
          references: [
            {
              label: 'Proof Verification and the Hardness of Approximation Problems',
              authors: 'Arora, S., Lund, C., Motwani, R., Sudan, M., & Szegedy, M.',
              venue: 'Journal of the ACM (JACM), 45(3):501–555',
              year: 1998,
            },
            {
              label: 'Some Optimal Inapproximability Results',
              authors: 'Håstad, J.',
              venue: 'Journal of the ACM (JACM), 48(4):798–859',
              year: 2001,
            },
            {
              label: 'The PCP Theorem by Gap Amplification',
              authors: 'Dinur, I.',
              venue: 'Journal of the ACM (JACM), 54(3):12',
              year: 2007,
            },
          ],
        },
        {
          id: 'counting-sharp-p-valiant-toda',
          title: 'Counting Complexity (#P), Valiant’s Permanent & Toda’s Theorem',
          subtitle:
            'Sharp-P Counting Class (#P) and Counting Satisfying Assignments (#SAT): why counting witnesses is vastly harder than finding one',
          tag: 'Internals · Counting & Toda',
          fragments: 2,
          takeaway:
            'Valiant proved computing the 0/1 matrix Permanent is #P-Complete (even though Determinant is in P!), and Toda’s Theorem proves PH ⊆ P^{#P}—a single counting oracle outweighs the entire Polynomial Hierarchy.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.6rem' }}>
              <div className="lab-grid-2">
                <div className="panel-box" style={{ borderColor: 'var(--accent-border)' }}>
                  <div className="panel-box-title" style={{ color: 'var(--accent)' }}>
                    Determinant (P) vs. Permanent (#P-Complete)
                  </div>
                  <MathFormula
                    display
                    tex="\det(A) = \sum_{\sigma \in S_n} \text{sgn}(\sigma) \prod_{i=1}^n A_{i,\sigma(i)} \;\in \mathbf{P}"
                  />
                  <MathFormula
                    display
                    tex="\text{perm}(A) = \sum_{\sigma \in S_n} \prod_{i=1}^n A_{i,\sigma(i)} \;\in \#\mathbf{P}\text{-Complete}"
                  />
                  <p style={{ margin: 0, fontSize: '0.78rem', color: 'var(--text-secondary)' }}>
                    For a bipartite graph&apos;s 0/1 biadjacency matrix <MathFormula tex="A" />,{' '}
                    <MathFormula tex="\text{perm}(A)" /> counts <strong>perfect matchings</strong>! Deciding if{' '}
                    <MathFormula tex="\text{perm}(A) &gt; 0" /> is in <MathFormula tex="\mathbf{P}" /> (Hopcroft–Karp,
                    Ch 7), yet <em>counting</em> them is <MathFormula tex="\#\mathbf{P}" />-Complete (Valiant 1979)!
                  </p>
                </div>

                <div className="panel-box" style={{ borderColor: 'var(--purple-border)' }}>
                  <div className="panel-box-title" style={{ color: 'var(--purple)' }}>
                    Toda’s Theorem (1991): PH ⊆ P^{'{#P}'}
                  </div>
                  <p style={{ margin: '0 0 0.45rem 0', fontSize: '0.78rem', color: 'var(--text-secondary)' }}>
                    Formally, <MathFormula tex="f \in \#\mathbf{P}" /> iff there is a poly-time NTM{' '}
                    <MathFormula tex="M" /> such that <MathFormula tex="f(x)" /> equals the number of accepting branches
                    of <MathFormula tex="M(x)" /> (canonical complete problem: <strong>#SAT</strong>).
                  </p>
                  <p style={{ margin: 0, fontSize: '0.78rem', color: 'var(--text-secondary)' }}>
                    Toda proved that a deterministic poly-time machine allowed <strong>just ONE query</strong> to a{' '}
                    <MathFormula tex="\#\mathbf{P}" /> oracle can decide EVERY language in the entire infinite Polynomial
                    Hierarchy (<MathFormula tex="\mathbf{PH}" />)!
                  </p>
                </div>
              </div>

              <div className="lab-grid-2">
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--ok-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--ok)' }}>
                      1. How Toda Collapses PH in Two Steps
                    </div>
                    <p style={{ margin: 0, fontSize: '0.78rem', color: 'var(--text-secondary)' }}>
                      (1) <strong>Valiant–Vazirani Isolation:</strong> Random linear hyperplanes isolate a unique SAT
                      solution with high probability, reducing <MathFormula tex="\mathbf{PH}" /> to{' '}
                      <MathFormula tex="\mathbf{BP}\cdot \oplus \mathbf{P}" /> (randomized parity). (2){' '}
                      <strong>Polynomial Amplification:</strong> A low-degree mod-<MathFormula tex="2^k" /> polynomial
                      turns <MathFormula tex="\mathbf{BPP}" /> randomness into a single deterministic{' '}
                      <MathFormula tex="\#\mathbf{P}" /> count!
                    </p>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--warn-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--warn)' }}>
                      2. Why BosonSampling Relies on #P-Hardness
                    </div>
                    <p style={{ margin: 0, fontSize: '0.78rem', color: 'var(--text-secondary)' }}>
                      Linear-optical photon interference amplitudes equal matrix <strong>permanents</strong>. Aaronson
                      &amp; Arkhipov (2011) showed classical exact/approximate sampling would collapse{' '}
                      <MathFormula tex="\mathbf{PH}" /> to the 3rd level via Stockmeyer counting + Toda&apos;s insight!
                    </p>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                Remember why <code>det(A)</code> is easy while <code>perm(A)</code> is hard: Gaussian elimination
                cancels rows using the alternating sign <MathFormula tex="\text{sgn}(\sigma)" /> (which is invariant
                under basis change). Without minus signs, no polynomial-time linear-algebraic elimination works—except
                modulo <MathFormula tex="2" />, where <MathFormula tex="+1 \equiv -1 \pmod 2" /> makes{' '}
                <MathFormula tex="\text{perm}(A) \equiv \det(A) \pmod 2 \in \mathbf{P}" />!
              </p>
              <Callout kind="production" title="Probabilistic Inference & Model Counting (#SAT) in Industry">
                Exact Bayesian network inference, probabilistic programming, and quantitative software verification
                (measuring how many inputs reach an insecure path) are <MathFormula tex="\#\mathbf{P}" />-complete,
                solved in production via knowledge compilation (<code>d-DNNF</code>, <code>ganak</code>) or Stockmeyer
                approximate hashing counters (<code>ApproxMC</code>).
              </Callout>
            </>
          ),
          references: [
            {
              label: 'The Complexity of Computing the Permanent',
              authors: 'Valiant, L. G.',
              venue: 'Theoretical Computer Science, 8(2):189–201',
              year: 1979,
            },
            {
              label: 'PP Is as Hard as the Polynomial-Time Hierarchy',
              authors: 'Toda, S.',
              venue: 'SIAM Journal on Computing (SICOMP), 20(5):865–877',
              year: 1991,
            },
          ],
        },
        {
          id: 'check-ip-pcp-toda',
          title: 'Diagnostic Check: IP Sum-Check, PCP Soundness & #P Counting',
          subtitle: 'Predict → Observe → Explain (POE)',
          tag: 'Retrieval Check · Section 14.2.3',
          fragments: 0,
          takeaway:
            'Sum-Check bounds cheating by d/|𝔽|, PCP constant-bit spot checks prove 7/8 + ε MAX-3SAT hardness, and Permanent is #P-Complete even when existence is in P.',
          visual: (
            <CheckQuestion
              scenario="A bipartite graph G = (U ∪ V, E) has biadjacency matrix A ∈ {0,1}^{n×n}. An algorithm needs to compute the exact number of distinct perfect matchings in G."
              prompt="Which complexity-theoretic statement accurately classifies this counting problem?"
              options={[
                {
                  id: 'a',
                  label: 'It is in P because Hopcroft–Karp finds a maximum matching in O(E √V) time',
                  detail: 'Hopcroft–Karp decides existence (perm(A) > 0), not the exact count perm(A).',
                },
                {
                  id: 'b',
                  label: 'It is in P because det(A) = perm(A) for all 0/1 matrices',
                  detail: 'det(A) ≡ perm(A) holds only modulo 2, not over the integers.',
                },
                {
                  id: 'c',
                  label: 'It is #P-Complete (Valiant’s Permanent Theorem), so an efficient algorithm would collapse PH via Toda’s Theorem',
                  detail: 'Counting perfect matchings equals perm(A), which is #P-Complete despite decision being in P.',
                },
                {
                  id: 'd',
                  label: 'It is NL-Complete by Immerman–Szelepcsényi',
                  detail: 'Immerman–Szelepcsényi gives logspace complementation for reachability, not #P counting.',
                },
              ]}
              correctId="c"
              explanation="The number of perfect matchings in a bipartite graph equals the permanent perm(A) of its 0/1 biadjacency matrix. Even though deciding whether perm(A) > 0 is in P (Hopcroft–Karp / network flow), Valiant (1979) proved computing perm(A) exactly is #P-Complete—and by Toda's Theorem (PH ⊆ P^{#P}), solving #P in polynomial time would collapse the entire Polynomial Hierarchy to P."
            />
          ),
          notes: (
            <p>
              Notice how a problem whose decision version sits cleanly in <MathFormula tex="\mathbf{P}" /> can have a{' '}
              <MathFormula tex="\#\mathbf{P}" />-complete counting version—another example is counting satisfying
              assignments to a <code>2-SAT</code> or monotone <code>2-DNF</code> formula!
            </p>
          ),
        },
      ],
    },
    {
      id: 'fine-grained-sota-and-lab',
      number: '14.2.4',
      title: 'Fine-Grained Complexity (ETH/SETH), 2024–2026 SOTA, Staff Apps & Lab',
      depth: 'sota',
      summary:
        'Fine-grained conditional lower bounds under ETH, SETH, 3SUM, and APSP (Orthogonal Vectors, Edit Distance, LCS, Fréchet), 2024–2026 SOTA in sum-check zk-SNARK provers and non-algebrizing circuit bounds, Staff sizing/defenses, and the interactive POE lab.',
      prerequisites: ['Sections 14.2.1–14.2.3 (NP, Circuit bounds, Sum-Check, PCP)'],
      terms: [
        'Exponential Time Hypothesis (ETH)',
        'Strong Exponential Time Hypothesis (SETH)',
        'Orthogonal Vectors (OV)',
        'Zero-Knowledge Succinct Non-Interactive Argument of Knowledge (zk-SNARK)',
      ],
      slides: [
        {
          id: 'fine-grained-eth-seth-ov-apsp',
          title: 'Fine-Grained Complexity (ETH, SETH, 3SUM, APSP): Why P Isn’t Always Fast',
          subtitle:
            'Exponential Time Hypothesis (ETH), Strong Exponential Time Hypothesis (SETH), Three-Element Zero-Sum Problem (3SUM), and All-Pairs Shortest Paths (APSP) explain quadratic & cubic walls inside P',
          tag: 'SOTA · Fine-Grained Lower Bounds',
          fragments: 2,
          takeaway:
            'Under SETH, Orthogonal Vectors (OV) embeds into Edit Distance, Longest Common Subsequence (LCS), and Fréchet Distance—proving O(n^{2−ε}) polynomial algorithms cannot exist unless k-SAT falls below 2^n.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.6rem' }}>
              <FineGrainedWebSvg />
              <div className="lab-grid-2">
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--danger-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--danger)' }}>
                      1. ETH vs. SETH Exact Hypotheses (Impagliazzo–Paturi)
                    </div>
                    <p style={{ margin: 0, fontSize: '0.78rem', color: 'var(--text-secondary)' }}>
                      <strong>ETH:</strong> 3-SAT cannot be solved in <MathFormula tex="2^{o(n)}" /> time (rules out
                      subexponential algorithms like <MathFormula tex="2^{\sqrt{n}}" />).{' '}
                      <strong>SETH:</strong> For every <MathFormula tex="\delta &gt; 0" />, there exists{' '}
                      <MathFormula tex="k" /> such that <MathFormula tex="k" />-SAT cannot be solved in{' '}
                      <MathFormula tex="O(2^{(1-\delta)n})" /> time—asserting brute-force <MathFormula tex="2^n" />{' '}
                      cannot be shaved exponentially as clause width <MathFormula tex="k \to \infty" />.
                    </p>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--accent-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--accent)' }}>
                      2. Backurs–Indyk (2015): Why Edit Distance Is Stuck at n²
                    </div>
                    <p style={{ margin: 0, fontSize: '0.78rem', color: 'var(--text-secondary)' }}>
                      Splitting <MathFormula tex="n" /> variables into <MathFormula tex="n/2 + n/2" /> reduces{' '}
                      <MathFormula tex="k" />-SAT to <strong>Orthogonal Vectors (OV)</strong> on{' '}
                      <MathFormula tex="N = 2^{n/2}" /> binary vectors. Encoding vector coordinate gadgets into two
                      strings of length <MathFormula tex="L = \Theta(N \cdot m)" /> forces optimal alignment cost to
                      drop iff some <MathFormula tex="\langle a, b \rangle = 0" />—proving{' '}
                      <strong>Edit Distance &amp; LCS</strong> require <MathFormula tex="n^{2-o(1)}" /> under SETH!
                    </p>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                Notice how fine-grained complexity closes a huge gap left by classical <MathFormula tex="\mathbf{P}" /> vs.{' '}
                <MathFormula tex="\mathbf{NP}" />: at <MathFormula tex="n = 10^6" />, an <MathFormula tex="O(n \log n)" />{' '}
                algorithm finishes in milliseconds, whereas an <MathFormula tex="O(n^2)" /> dynamic program (Wagner–Fischer
                Edit Distance, LCS, Fréchet curve matching) performs <MathFormula tex="10^{12}" /> operations and times
                out! Fine-grained reductions prove that breaking <MathFormula tex="O(n^2)" /> for Edit Distance or{' '}
                <MathFormula tex="O(n^3)" /> for weighted All-Pairs Shortest Paths (APSP) is as unlikely as beating brute
                force on <MathFormula tex="k" />-SAT.
              </p>
              <Callout kind="invariant" title="Small Log-Factor Speedups Still Exist (Four Russians / Masek–Paterson)">
                SETH forbids <MathFormula tex="O(n^{2-\varepsilon})" /> for any constant{' '}
                <MathFormula tex="\varepsilon &gt; 0" />, NOT polylog improvements! Indeed, Edit Distance runs in{' '}
                <MathFormula tex="O(n^2 / \log^2 n)" /> via the Four-Russians lookup trick, and APSP runs in{' '}
                <MathFormula tex="n^3 / 2^{\Omega(\sqrt{\log n})}" /> (Ryan Williams 2014).
              </Callout>
            </>
          ),
          references: [
            {
              label: 'On the Complexity of k-SAT',
              authors: 'Impagliazzo, R., & Paturi, R.',
              venue: 'Journal of Computer and System Sciences (JCSS), 62(2):367–375',
              year: 2001,
            },
            {
              label: 'Edit Distance Cannot Be Computed in Strongly Subquadratic Time (unless SETH is false)',
              authors: 'Backurs, A., & Indyk, P.',
              venue: 'ACM Symposium on Theory of Computing (STOC)',
              year: 2015,
            },
          ],
        },
        {
          id: 'sota-2024-2026-zk-sumcheck-circuits',
          title: '2024–2026 State of the Art: Succinct Sum-Check zk-SNARKs & Non-Algebrizing Bounds',
          subtitle:
            'How Shamir’s Sum-Check (IP = PSPACE) and PCP/IOP proximity tests power 2024–2026 zero-knowledge provers alongside modern circuit and graph breakthroughs',
          tag: 'SOTA · 2024–2026 Frontier',
          fragments: 2,
          takeaway:
            '2024–2026 zk-SNARK / Interactive Oracle Proof (IOP) stacks (Jolt, HyperNova, Binius, FRI) replace FFT bottlenecks with linear-time Sum-Check over small fields, while Williams-style algo-to-lower-bound proofs and subcubic/near-linear graph breakthroughs push complexity frontiers.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.6rem' }}>
              <div className="lab-grid-2">
                <div className="panel-box" style={{ borderColor: 'var(--accent-border)' }}>
                  <div className="panel-box-title" style={{ color: 'var(--accent)' }}>
                    1. 2024–2026 ZK Systems: IP Sum-Check Replaces Giant FFTs
                  </div>
                  <p style={{ margin: 0, fontSize: '0.78rem', color: 'var(--text-secondary)' }}>
                    Older Zero-Knowledge Succinct Non-Interactive Argument of Knowledge (<strong>zk-SNARK</strong>)
                    provers spent <MathFormula tex="O(N \log N)" /> time on huge 256-bit Number Theoretic Transforms
                    (FFTs). Modern 2024–2026 <strong>Interactive Oracle Proof (IOP)</strong> stacks (<code>Jolt</code>,{' '}
                    <code>HyperNova</code>, <code>Binius</code>) run <strong>linear-time <MathFormula tex="O(N)" />{' '}
                    multilinear Sum-Check</strong> (directly from <MathFormula tex="\mathbf{IP} = \mathbf{PSPACE}" />!)
                    combined with <strong>Fast Reed–Solomon IOP of Proximity (FRI)</strong> / small-field{' '}
                    <MathFormula tex="\mathbb{F}_{2^{128}}" /> or 31-bit Mersenne (<MathFormula tex="2^{31}-1" />)
                    arithmetic on Graphics Processing Units (GPUs)!
                  </p>
                </div>

                <div className="panel-box" style={{ borderColor: 'var(--purple-border)' }}>
                  <div className="panel-box-title" style={{ color: 'var(--purple)' }}>
                    2. Circuit Lower Bounds &amp; Fine-Grained Frontiers
                  </div>
                  <p style={{ margin: 0, fontSize: '0.78rem', color: 'var(--text-secondary)' }}>
                    Building on Ryan Williams&apos; non-relativizing, non-natural{' '}
                    <MathFormula tex="\mathbf{NEXP} \not\subseteq \mathbf{ACC}^0" /> (2011) and Nondeterministic
                    Quasi-Polynomial Time (<MathFormula tex="\mathbf{NQP} \not\subseteq \mathbf{ACC}^0" />), recent 2023–2025 results tighten
                    fine-grained graph algorithms (deterministic almost-linear min-cut and negative-weight shortest
                    paths) and map conditional lower bounds for Transformer attention (<MathFormula tex="n^{2-o(1)}" />{' '}
                    under SETH when dimension <MathFormula tex="d = \omega(\log n)" />)!
                  </p>
                </div>
              </div>

              <div className="lab-grid-2">
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--ok-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--ok)' }}>
                      Why Transformer Attention Hits the Exact Same SETH Wall
                    </div>
                    <p style={{ margin: 0, fontSize: '0.78rem', color: 'var(--text-secondary)' }}>
                      Alman &amp; Song (2023) proved that computing exact softmax attention{' '}
                      <MathFormula tex="\text{softmax}(QK^T)V" /> over <MathFormula tex="n" /> tokens requires{' '}
                      <MathFormula tex="n^{2-o(1)}" /> time under <strong>SETH</strong> unless entry magnitudes are
                      bounded (<MathFormula tex="B = o(\sqrt{\log n})" />)—explaining mathematically why fast attention
                      relies on FlashAttention tiling or low-rank/sparse approximations!
                    </p>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--teal-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--teal)' }}>
                      Fiat–Shamir Compiles IP + PCP Into Non-Interactive Proofs
                    </div>
                    <p style={{ margin: 0, fontSize: '0.78rem', color: 'var(--text-secondary)' }}>
                      Replacing the Verifier&apos;s public random coins <MathFormula tex="r_i" /> with cryptographic
                      hashes <MathFormula tex="H(\text{transcript})" /> compiles multi-round Sum-Check + FRI/PCP
                      commitments into a succinct non-interactive proof verified in milliseconds on-chain or in-browser.
                    </p>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                Look at the stunning bridge from 1990s complexity theory to 2024–2026 production cryptography and AI:
                Sum-Check (<MathFormula tex="\mathbf{IP} = \mathbf{PSPACE}" />) and <code>PCP</code> local spot
                checking evolved into <strong>Interactive Oracle Proofs (IOPs)</strong> (Ben-Sasson–Chiesa–Spooner 2016),
                powering verifiable zkVM execution (RISC-V / Jolt / SP1) where provers use small-field SIMD/GPU
                parallelism to avoid giant 256-bit elliptic-curve FFT memory walls.
              </p>
              <Callout kind="research" title="Bounded-Entry Attention Bypass">
                Just as Edit Distance drops from <MathFormula tex="O(n^2)" /> to <MathFormula tex="O(n \cdot d)" /> when
                edit budget <MathFormula tex="d" /> is small, exact softmax attention escapes the{' '}
                <MathFormula tex="n^{2-o(1)}" /> SETH barrier in bounded-norm regimes via polynomial kernel expansions
                (Alman &amp; Song, NeurIPS 2023).
              </Callout>
            </>
          ),
          references: [
            {
              label: 'Non-Uniform ACC Circuit Lower Bounds',
              authors: 'Williams, R.',
              venue: 'Journal of the ACM (JACM), 61(1):2',
              year: 2014,
            },
            {
              label: 'Proofs, Arguments, and Zero-Knowledge',
              authors: 'Thaler, J.',
              venue: 'Foundations and Trends in Privacy and Security, 4(2–4):117–660',
              year: 2022,
            },
            {
              label: 'Fast Attention Requires Bounded Entries',
              authors: 'Alman, J., & Song, Z.',
              venue: 'Advances in Neural Information Processing Systems (NeurIPS)',
              year: 2023,
            },
          ],
        },
        {
          id: 'staff-apps-prover-sizing-seth-cliffs',
          title: 'Staff & Principal Applications: ZK Prover Sizing & SETH Latency Cliffs',
          subtitle:
            'Hardware Dynamic Random-Access Memory (DRAM) / Video RAM (VRAM) sizing math for Sum-Check IOP provers and guarding production diff/regex pipelines against SETH O(n²) timeouts',
          tag: 'Production · Staff Engineering',
          fragments: 2,
          takeaway:
            'Small-field Sum-Check cuts prover RAM from 64+ GiB (256-bit FFTs) to ~4–8 GiB for 2²⁸ gates; meanwhile SETH warns that any unrestricted O(n²) diff/LCS endpoint explodes at n = 100k unless capped by Myers O(n·d) or banded DP.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.6rem' }}>
              <CodeWalkthrough
                title="Guarding Production String Pipelines Against SETH O(n²) Cliffs"
                filename="seth_guard_edit.py"
                language="python"
                code={`def bounded_edit_distance(a: str, b: str, max_edits: int) -> int | None:
    """Bypass SETH O(n^2) wall by bounding band width w = 2*max_edits + 1 -> O(n * max_edits)."""
    n, m = len(a), len(b)
    if abs(n - m) > max_edits:
        return None  # Fast-reject impossible pairs in O(1)!

    INF = max_edits + 1
    prev = [INF] * (m + 1)
    for j in range(min(m, max_edits) + 1):
        prev[j] = j

    for i in range(1, n + 1):
        lo = max(1, i - max_edits)
        hi = min(m, i + max_edits)
        curr = [INF] * (m + 1)
        if i <= max_edits:
            curr[0] = i
        for j in range(lo, hi + 1):
            cost = 0 if a[i - 1] == b[j - 1] else 1
            curr[j] = min(prev[j] + 1, curr[j - 1] + 1, prev[j - 1] + cost)
        prev = curr
    return prev[m] if prev[m] <= max_edits else None`}
                steps={[
                  {
                    title: 'O(1) Length-Delta Rejection',
                    lines: [3, 5],
                    tag: 'Pre-Filter',
                    explanation:
                      'Rejecting |n - m| > max_edits prevents attackers from feeding wildly mismatched payloads into the DP loop.',
                  },
                  {
                    title: 'Diagonal Banding Bypass',
                    lines: [12, 19],
                    tag: 'O(n·d) Fast Path',
                    explanation:
                      'When edits d ≪ n (e.g., git diff, DNA alignment, fuzzy search), restricting j ∈ [i−d, i+d] runs in O(n·d) time and O(n) space—completely avoiding the SETH O(n²) cliff!',
                  },
                ]}
              />
              <div className="lab-grid-2">
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--ok-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--ok)' }}>
                      Worked Sizing Math: Sum-Check ZK Prover Memory (N = 2²⁸)
                    </div>
                    <p style={{ margin: 0, fontSize: '0.78rem', color: 'var(--text-secondary)' }}>
                      Consider <MathFormula tex="N = 2^{28}" /> (<MathFormula tex="\approx 2.68 \times 10^8" />)
                      witness elements. In a 256-bit curve field (32 B/elem), storing 4 witness/FFT polynomials needs{' '}
                      <MathFormula tex="4 \times 32\text{ B} \times 2^{28} = 34.4\text{ GiB}" /> (exceeding a 24 GiB GPU
                      VRAM!). Switching to a 31-bit Mersenne Sum-Check field (4 B/elem) cuts that to{' '}
                      <strong><MathFormula tex="4.3\text{ GiB}" /></strong>—fitting inside one consumer GPU with{' '}
                      <MathFormula tex="O(N)" /> linear memory bandwidth!
                    </p>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--danger-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--danger)' }}>
                      Operational Trap: Unbounded O(n²) Diff / Edit Endpoints
                    </div>
                    <p style={{ margin: 0, fontSize: '0.78rem', color: 'var(--text-secondary)' }}>
                      At <MathFormula tex="n = 100{,}000" /> chars, naive <MathFormula tex="O(n^2)" /> Edit Distance
                      executes <MathFormula tex="10^{10}" /> cell updates (~15–40 s CPU stall + Out-Of-Memory (OOM) if
                      full matrix kept). Always enforce <code>max_edits</code> banding, Myers <MathFormula tex="O(n \cdot d)" />{' '}
                      / patience diff, or bit-parallel Single Instruction, Multiple Data (SIMD) 64-bit word ops, and
                      monitor p99 latency with <code>perf stat -e instructions,cycles</code>.
                    </p>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                Every Principal Engineer should carry two complexity reflexes into design reviews: (1) Whenever a spec
                requests exact all-pairs matching, Edit Distance, LCS, or unconstrained softmax over{' '}
                <MathFormula tex="n &gt; 50\text{k}" />, check <strong>SETH</strong>—you cannot magically optimize an{' '}
                <MathFormula tex="O(n^2)" /> kernel into <MathFormula tex="O(n \log n)" /> without changing the problem
                (bounded <MathFormula tex="d" />, sketching/MinHash, or sparsity); (2) Whenever a cryptographic system
                needs succinct verification of large computations, Sum-Check + FRI over small fields delivers linear{' '}
                <MathFormula tex="O(N)" /> prover scaling!
              </p>
              <Callout kind="pitfall" title="Do Not Confuse O(n) Space with O(n) Time in Hirschberg DP">
                Hirschberg&apos;s divide-and-conquer computes exact Edit Distance / LCS alignments in{' '}
                <MathFormula tex="O(n)" /> RAM—saving you from an OOM crash—but it STILL takes{' '}
                <MathFormula tex="\Theta(n^2)" /> CPU time as dictated by SETH!
              </Callout>
            </>
          ),
          references: [
            {
              label: 'A Fast Bit-Vector Algorithm for Approximate String Matching Based on Dynamic Programming',
              authors: 'Myers, G.',
              venue: 'Journal of the ACM (JACM), 46(3):395–415',
              year: 1999,
            },
          ],
        },
        {
          id: 'lab-complexity-hierarchy-pcp',
          title: 'Interactive Lab: Complexity Hierarchies, Savitch Halving, Sum-Check, PCP & SETH',
          subtitle:
            'Predict → Observe → Explain (POE) across Savitch recursion, Immerman–Szelepcsényi counting, Karp–Lipton collapse, Sum-Check over 𝔽₇, 3-bit PCP verifier, and SETH → OV → Edit Distance',
          tag: 'Interactive Lab · POE',
          fragments: 0,
          takeaway:
            'Stepping through Savitch’s reused stack, NL inductive counters, Karp–Lipton self-reducibility, Sum-Check Schwartz–Zippel soundness, 3-bit PCP 7/8 gap, and SETH split-in-the-middle unifies Chapter 14.',
          visual: <ComplexityHierarchyAndPcpLab />,
          notes: (
            <p>
              Start every preset at <strong>Step 0 (Predict)</strong> and commit an answer before advancing to{' '}
              <strong>Step 1 (Observe Trace)</strong> and <strong>Step 2 (Explain)</strong>. Switch between{' '}
              <strong>Mode A (Space, NL &amp; PH Hierarchies)</strong> and{' '}
              <strong>Mode B (IP Sum-Check, PCP &amp; SETH)</strong>.
            </p>
          ),
        },
        {
          id: 'check-seth-sota-capstone',
          title: 'Diagnostic Check: SETH Lower Bounds & Production Sum-Check Sizing',
          subtitle: 'Predict → Observe → Explain (POE)',
          tag: 'Retrieval Check · Section 14.2.4',
          fragments: 0,
          takeaway:
            'SETH forbids strongly subquadratic O(n^{2−ε}) exact Edit Distance/LCS in general, forcing bounded/sketch bypasses in production—while Sum-Check IOPs scale linearly O(N) over small fields.',
          visual: (
            <CheckQuestion
              scenario="A Staff Engineer is reviewing a pull request (PR) that replaces a bounded-diff endpoint (currently failing on 200k-line files) with Hirschberg’s linear-space Longest Common Subsequence (LCS) algorithm, claiming it eliminates the 30-second p99 CPU timeout because Dynamic Programming (DP) memory drops from 320 GB to 2 MB."
              prompt="Based on Fine-Grained Complexity (SETH) and Hirschberg’s algorithm, what will happen in production?"
              options={[
                {
                  id: 'a',
                  label: 'Both RAM and CPU latency drop to O(n log n) because divide-and-conquer halves the string',
                  detail: 'Hirschberg recurses on both halves across every split row, keeping total work quadratic.',
                },
                {
                  id: 'b',
                  label: 'It violates the Relativization barrier and fails to compile in Rust/C++',
                  detail: 'Relativization is a proof-technique barrier, not a runtime limitation of Hirschberg.',
                },
                {
                  id: 'c',
                  label: 'Exact LCS becomes NP-Complete above n = 100,000',
                  detail: 'LCS remains in P (O(n²)), just conditionally unable to run in O(n^{2−ε}) under SETH.',
                },
                {
                  id: 'd',
                  label: 'RAM drops to O(n) (eliminating OOM), but CPU time stays Θ(n²) ≈ 4×10¹⁰ ops—the 30s timeout remains unless bounded/banded',
                  detail: 'Under SETH, no exact general LCS/Edit Distance algorithm beats n^{2−o(1)} CPU time.',
                },
              ]}
              correctId="d"
              explanation="Hirschberg's algorithm trades two forward/backward DP passes per midpoint split to reduce space from O(n²) to O(n), eliminating OOM crashes—but its total CPU work remains Θ(n²). By Backurs–Indyk (2015), any strongly subquadratic O(n^{2−ε}) exact LCS or Edit Distance algorithm would refute SETH. To eliminate the CPU latency cliff at n = 200k, the team must bound edit distance d (Myers O(n·d) diff) or use approximate sketching."
            />
          ),
          notes: (
            <p>
              This concludes Chapter 14 and the Algorithms track: from <MathFormula tex="\mathbf{L}" /> and{' '}
              <MathFormula tex="\mathbf{NL}" /> up through <MathFormula tex="\mathbf{PSPACE}" />,{' '}
              <MathFormula tex="\mathbf{PH}" />, <MathFormula tex="\mathbf{IP}" />, <MathFormula tex="\mathbf{PCP}" />,{' '}
              <MathFormula tex="\#\mathbf{P}" />, and fine-grained <MathFormula tex="\mathbf{SETH}" /> engineering.
            </p>
          ),
        },
      ],
    },
  ],
};
