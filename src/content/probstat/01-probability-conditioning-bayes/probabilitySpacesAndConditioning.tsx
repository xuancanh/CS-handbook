import type { Topic } from '@/types/content';
import { Callout } from '@/components/Callout';
import {
  CheckQuestion,
  CodeWalkthrough,
  Derivation,
  Fragment,
  MathFormula,
} from '@/primitives';

function ProbabilityTripleSvg() {
  return (
    <svg
      viewBox="0 0 820 218"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 820, margin: '0 auto' }}
      role="img"
      aria-label="Probability triple showing Sample Space Omega, Event sigma-algebra F, and Kolmogorov's three axioms"
    >
      {/* Left Card: Sample Space & Event Algebra */}
      <rect x="14" y="10" width="402" height="198" rx="10" fill="var(--bg-elevated)" stroke="var(--accent)" strokeWidth="1.6" />
      <text x="30" y="33" fontSize="11.8" fontWeight="700" fill="var(--accent)">
        A. Sample Space Ω &amp; Event Family ℱ
      </text>
      <text x="30" y="49" fontSize="9.8" fill="var(--text-muted)">
        Outcomes ω ∈ Ω; measurable subsets A, B ⊆ Ω live in σ-algebra ℱ
      </text>

      {/* Outer Omega box */}
      <rect x="30" y="62" width="370" height="132" rx="8" fill="var(--bg-subtle)" stroke="var(--border-strong)" strokeWidth="1.4" />
      <text x="42" y="80" fontSize="10.5" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
        Ω (Total Mass P(Ω) = 1.0)
      </text>

      {/* Disjoint Event A1 */}
      <rect x="44" y="94" width="102" height="82" rx="8" fill="var(--accent-soft)" stroke="var(--accent)" strokeWidth="1.6" />
      <text x="95" y="128" textAnchor="middle" fontSize="10.8" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--accent)">
        Event A₁
      </text>
      <text x="95" y="146" textAnchor="middle" fontSize="9.5" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        P(A₁) = 0.30
      </text>

      {/* Disjoint Event A2 */}
      <rect x="160" y="94" width="102" height="82" rx="8" fill="var(--teal-soft)" stroke="var(--teal)" strokeWidth="1.6" />
      <text x="211" y="128" textAnchor="middle" fontSize="10.8" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--teal)">
        Event A₂
      </text>
      <text x="211" y="146" textAnchor="middle" fontSize="9.5" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        P(A₂) = 0.25
      </text>

      {/* Complement region */}
      <rect x="276" y="94" width="110" height="82" rx="8" fill="var(--bg-elevated)" stroke="var(--border-strong)" strokeDasharray="4 3" />
      <text x="331" y="128" textAnchor="middle" fontSize="10.2" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        (A₁ ∪ A₂)ᶜ
      </text>
      <text x="331" y="146" textAnchor="middle" fontSize="9.5" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        P = 0.45
      </text>

      {/* Right Card: Kolmogorov's 3 Axioms */}
      <rect x="430" y="10" width="376" height="198" rx="10" fill="var(--bg-elevated)" stroke="var(--ok)" strokeWidth="1.6" />
      <text x="446" y="33" fontSize="11.8" fontWeight="700" fill="var(--ok)">
        B. Kolmogorov’s Three Axioms (1933)
      </text>
      <text x="446" y="49" fontSize="9.1" fill="var(--text-muted)">
        Every probability law follows from these three axioms
      </text>

      {[
        {
          title: 'Axiom 1 — Non-Negativity',
          formula: 'P(A) ≥ 0   for every event A ∈ ℱ',
          y: 62,
          tone: 'var(--accent)',
          soft: 'var(--accent-soft)',
          bd: 'var(--accent-border)',
        },
        {
          title: 'Axiom 2 — Unit Normalization',
          formula: 'P(Ω) = 1   (some outcome always occurs)',
          y: 110,
          tone: 'var(--teal)',
          soft: 'var(--teal-soft)',
          bd: 'var(--teal-border)',
        },
        {
          title: 'Axiom 3 — Countable Additivity',
          formula: 'Pairwise disjoint Aᵢ ⇒ P(⋃ᵢ Aᵢ) = ∑ᵢ P(Aᵢ)',
          y: 158,
          tone: 'var(--ok)',
          soft: 'var(--ok-soft)',
          bd: 'var(--ok-border)',
        },
      ].map((ax) => (
        <g key={ax.title}>
          <rect x="446" y={ax.y} width="344" height="40" rx="7" fill={ax.soft} stroke={ax.bd} />
          <text x="458" y={ax.y + 16} fontSize="10" fontWeight="700" fill={ax.tone}>
            {ax.title}
          </text>
          <text x="458" y={ax.y + 32} fontSize="10.2" fontWeight="600" fontFamily="var(--font-mono)" fill="var(--text)">
            {ax.formula}
          </text>
        </g>
      ))}
    </svg>
  );
}

function ConditioningUniverseSvg() {
  return (
    <svg
      viewBox="0 0 820 214"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 820, margin: '0 auto' }}
      role="img"
      aria-label="Conditioning restricts the sample space from Omega to event B and renormalizes probabilities by dividing by P(B)"
    >
      <defs>
        <marker id="cond-arr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--accent)" />
        </marker>
      </defs>

      {/* Left: Prior Universe Omega */}
      <rect x="14" y="10" width="356" height="194" rx="10" fill="var(--bg-elevated)" stroke="var(--border-strong)" strokeWidth="1.6" />
      <text x="30" y="32" fontSize="11.5" fontWeight="700" fill="var(--text)">
        1. Full Sample Space Ω (Mass = 1.00)
      </text>
      <text x="30" y="48" fontSize="9.6" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        P(A) = 0.40 · P(B) = 0.25 · P(A ∩ B) = 0.15
      </text>

      {/* Overlapping A and B inside Omega */}
      <rect x="30" y="60" width="324" height="130" rx="8" fill="var(--bg-subtle)" stroke="var(--border)" />
      <ellipse cx="146" cy="125" rx="84" ry="48" fill="var(--accent-soft)" fillOpacity="0.8" stroke="var(--accent)" strokeWidth="1.8" />
      <ellipse cx="238" cy="125" rx="74" ry="48" fill="var(--teal-soft)" fillOpacity="0.72" stroke="var(--teal)" strokeWidth="1.8" />

      <text x="98" y="122" textAnchor="middle" fontSize="10.2" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--accent)">
        A \ B
      </text>
      <text x="98" y="138" textAnchor="middle" fontSize="9.5" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        0.25
      </text>

      <text x="192" y="122" textAnchor="middle" fontSize="10" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
        A ∩ B
      </text>
      <text x="192" y="138" textAnchor="middle" fontSize="9.8" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
        0.15
      </text>

      <text x="278" y="122" textAnchor="middle" fontSize="10.2" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--teal)">
        B \ A
      </text>
      <text x="278" y="138" textAnchor="middle" fontSize="9.5" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        0.10
      </text>

      {/* Transition arrow */}
      <line x1="378" y1="108" x2="434" y2="108" stroke="var(--accent)" strokeWidth="2.4" markerEnd="url(#cond-arr)" />
      <text x="406" y="96" textAnchor="middle" fontSize="9.6" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--accent)">
        Observe B
      </text>
      <text x="406" y="124" textAnchor="middle" fontSize="9.2" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        ÷ P(B)
      </text>

      {/* Right: Restricted Universe B */}
      <rect x="444" y="10" width="362" height="194" rx="10" fill="var(--bg-elevated)" stroke="var(--teal)" strokeWidth="1.8" />
      <text x="460" y="32" fontSize="11.5" fontWeight="700" fill="var(--teal)">
        2. Restricted Universe Ω′ = B (Renormalized = 1.00)
      </text>
      <text x="460" y="48" fontSize="9.6" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        All outcomes outside B are discarded (mass 0)
      </text>

      {/* Proportional bar for B split into A∩B (60%) and B\A (40%) */}
      <rect x="462" y="72" width="196" height="58" rx="7" fill="var(--accent-soft)" stroke="var(--accent)" strokeWidth="1.7" />
      <text x="560" y="98" textAnchor="middle" fontSize="9.8" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--accent)">
        P(A | B) = 0.15/0.25 = 0.60
      </text>
      <text x="560" y="116" textAnchor="middle" fontSize="9.4" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        60% of B lies in A
      </text>

      <rect x="662" y="72" width="126" height="58" rx="7" fill="var(--teal-soft)" stroke="var(--teal)" strokeWidth="1.7" />
      <text x="725" y="98" textAnchor="middle" fontSize="10.4" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--teal)">
        P(Aᶜ | B) = 0.40
      </text>
      <text x="725" y="116" textAnchor="middle" fontSize="9.4" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        0.10 / 0.25
      </text>

      <rect x="462" y="146" width="326" height="44" rx="7" fill="var(--ok-soft)" stroke="var(--ok-border)" />
      <text x="625" y="165" textAnchor="middle" fontSize="10.2" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--ok)">
        P(· | B) is a valid probability measure on Ω!
      </text>
      <text x="625" y="181" textAnchor="middle" fontSize="9.0" fill="var(--text-secondary)">
        Satisfies all 3 Kolmogorov axioms inside world B
      </text>
    </svg>
  );
}

function TotalProbabilityPartitionSvg() {
  return (
    <svg
      viewBox="0 0 820 210"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 820, margin: '0 auto' }}
      role="img"
      aria-label="Partition of sample space Omega into H1, H2, H3 sliced by event E, alongside a probability tree computing P(E)"
    >
      {/* Left: Partition Diagram */}
      <rect x="14" y="10" width="386" height="190" rx="10" fill="var(--bg-elevated)" stroke="var(--accent)" strokeWidth="1.6" />
      <text x="30" y="32" fontSize="11.5" fontWeight="700" fill="var(--accent)">
        A. Disjoint Partition H₁ ⊔ H₂ ⊔ H₃ = Ω
      </text>
      <text x="30" y="48" fontSize="9.6" fill="var(--text-muted)">
        Event E (e.g., Request Timeout) decomposes across traffic tiers
      </text>

      {/* Partition columns inside [30..384], y=[60..186] */}
      <rect x="30" y="60" width="166" height="124" rx="6" fill="var(--accent-soft)" stroke="var(--accent)" strokeWidth="1.4" />
      <text x="113" y="80" textAnchor="middle" fontSize="10.5" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--accent)">
        H₁: Cache Hit (50%)
      </text>

      <rect x="200" y="60" width="104" height="124" rx="6" fill="var(--teal-soft)" stroke="var(--teal)" strokeWidth="1.4" />
      <text x="252" y="80" textAnchor="middle" fontSize="10.5" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--teal)">
        H₂: Primary
      </text>

      <rect x="308" y="60" width="76" height="124" rx="6" fill="var(--purple-soft)" stroke="var(--purple)" strokeWidth="1.4" />
      <text x="346" y="80" textAnchor="middle" fontSize="10.5" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--purple)">
        H₃ (20%)
      </text>

      {/* Event E band crossing all 3 */}
      <rect x="30" y="114" width="354" height="44" rx="6" fill="var(--danger-soft)" fillOpacity="0.88" stroke="var(--danger)" strokeWidth="1.8" />
      <text x="113" y="133" textAnchor="middle" fontSize="9.6" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--danger)">
        E ∩ H₁
      </text>
      <text x="113" y="149" textAnchor="middle" fontSize="9.2" fontFamily="var(--font-mono)" fill="var(--text)">
        0.50 × 0.02 = 0.010
      </text>

      <text x="252" y="133" textAnchor="middle" fontSize="9.6" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--danger)">
        E ∩ H₂
      </text>
      <text x="252" y="149" textAnchor="middle" fontSize="8.8" fontFamily="var(--font-mono)" fill="var(--text)">
        0.30×0.05=.015
      </text>

      <text x="346" y="133" textAnchor="middle" fontSize="9.6" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--danger)">
        E ∩ H₃
      </text>
      <text x="346" y="149" textAnchor="middle" fontSize="9.2" fontFamily="var(--font-mono)" fill="var(--text)">
        0.020
      </text>

      <text x="207" y="177" textAnchor="middle" fontSize="8.9" fontWeight="600" fill="var(--text-secondary)">
        Slices E∩H₁, E∩H₂, E∩H₃ are disjoint → Axiom 3 sums them
      </text>

      {/* Right: Branch Summation */}
      <rect x="414" y="10" width="392" height="190" rx="10" fill="var(--bg-elevated)" stroke="var(--ok)" strokeWidth="1.6" />
      <text x="430" y="32" fontSize="11.5" fontWeight="700" fill="var(--ok)">
        B. Weighted Branch Sum = Total P(E)
      </text>
      <text x="430" y="48" fontSize="9.6" fill="var(--text-muted)">
        Multiply along each root-to-leaf path, then sum across partition Hᵢ
      </text>

      {[
        { tier: 'H₁ (Cache)', pH: '0.50', pEH: '0.02', prod: '0.010', y: 62, tone: 'var(--accent)' },
        { tier: 'H₂ (Primary Store)', pH: '0.30', pEH: '0.05', prod: '0.015', y: 98, tone: 'var(--teal)' },
        { tier: 'H₃ (Remote Call)', pH: '0.20', pEH: '0.10', prod: '0.020', y: 134, tone: 'var(--purple)' },
      ].map((r) => (
        <g key={r.tier}>
          <rect x="430" y={r.y} width="360" height="28" rx="6" fill="var(--bg-subtle)" stroke="var(--border)" />
          <text x="442" y={r.y + 18} fontSize="9.8" fontWeight="700" fontFamily="var(--font-mono)" fill={r.tone}>
            {r.tier}
          </text>
          <text x="568" y={r.y + 18} fontSize="9.5" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
            {r.pH} × {r.pEH}
          </text>
          <text x="776" y={r.y + 18} textAnchor="end" fontSize="10" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
            = {r.prod}
          </text>
        </g>
      ))}

      <rect x="430" y="168" width="360" height="24" rx="5" fill="var(--ok-soft)" stroke="var(--ok-border)" />
      <text x="610" y="184" textAnchor="middle" fontSize="10.2" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--ok)">
        Total P(E) = 0.010 + 0.015 + 0.020 = 0.045 (4.5%)
      </text>
    </svg>
  );
}

function ForkVsColliderSvg() {
  return (
    <svg
      viewBox="0 0 820 218"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 820, margin: '0 auto' }}
      role="img"
      aria-label="Comparison of Common Cause Fork A <- C -> B where conditioning on C creates independence versus Common Effect Collider A -> C <- B where conditioning on C induces dependence"
    >
      <defs>
        <marker id="dag-arr-acc" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--accent)" />
        </marker>
        <marker id="dag-arr-pur" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--purple)" />
        </marker>
      </defs>

      {/* Left: Common Cause Fork */}
      <rect x="14" y="10" width="386" height="198" rx="10" fill="var(--bg-elevated)" stroke="var(--accent)" strokeWidth="1.6" />
      <text x="30" y="32" fontSize="11.5" fontWeight="700" fill="var(--accent)">
        A. Common Cause (Fork): A ← C → B
      </text>
      <text x="30" y="48" fontSize="9.6" fill="var(--text-muted)">
        Marginally coupled (A ⫫̸ B), yet independent once C is fixed (A ⊥ B | C)
      </text>

      {/* Node C (top center) */}
      <rect x="132" y="62" width="150" height="36" rx="7" fill="var(--accent-soft)" stroke="var(--accent)" strokeWidth="1.7" />
      <text x="207" y="84" textAnchor="middle" fontSize="10.2" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--accent)">
        C: Traffic Surge
      </text>

      {/* Arrows C -> A and C -> B */}
      <line x1="172" y1="98" x2="112" y2="128" stroke="var(--accent)" strokeWidth="2" markerEnd="url(#dag-arr-acc)" />
      <line x1="242" y1="98" x2="302" y2="128" stroke="var(--accent)" strokeWidth="2" markerEnd="url(#dag-arr-acc)" />

      <rect x="34" y="132" width="152" height="36" rx="7" fill="var(--bg-subtle)" stroke="var(--border-strong)" />
      <text x="110" y="154" textAnchor="middle" fontSize="10" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
        A: High Load Alert
      </text>

      <rect x="228" y="132" width="152" height="36" rx="7" fill="var(--bg-subtle)" stroke="var(--border-strong)" />
      <text x="304" y="154" textAnchor="middle" fontSize="10" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
        B: Slow Query
      </text>

      <rect x="30" y="176" width="354" height="24" rx="5" fill="var(--ok-soft)" stroke="var(--ok-border)" />
      <text x="207" y="192" textAnchor="middle" fontSize="9.5" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--ok)">
        Knowing C blocks the path: P(A, B | C) = P(A | C)·P(B | C)
      </text>

      {/* Right: Common Effect Collider */}
      <rect x="420" y="10" width="386" height="198" rx="10" fill="var(--bg-elevated)" stroke="var(--purple)" strokeWidth="1.6" />
      <text x="436" y="32" fontSize="11.5" fontWeight="700" fill="var(--purple)">
        B. Common Effect (Collider): A → C ← B
      </text>
      <text x="436" y="48" fontSize="9.6" fill="var(--text-muted)">
        Marginally independent (A ⊥ B), yet coupled given C (Explaining Away!)
      </text>

      <rect x="438" y="62" width="156" height="36" rx="7" fill="var(--bg-subtle)" stroke="var(--border-strong)" />
      <text x="516" y="84" textAnchor="middle" fontSize="10" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
        A: Bad Deploy
      </text>

      <rect x="632" y="62" width="156" height="36" rx="7" fill="var(--bg-subtle)" stroke="var(--border-strong)" />
      <text x="710" y="84" textAnchor="middle" fontSize="10" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
        B: Disk Fault
      </text>

      {/* Arrows A -> C and B -> C */}
      <line x1="516" y1="98" x2="578" y2="128" stroke="var(--purple)" strokeWidth="2" markerEnd="url(#dag-arr-pur)" />
      <line x1="710" y1="98" x2="648" y2="128" stroke="var(--purple)" strokeWidth="2" markerEnd="url(#dag-arr-pur)" />

      <rect x="528" y="132" width="170" height="36" rx="7" fill="var(--purple-soft)" stroke="var(--purple)" strokeWidth="1.7" />
      <text x="613" y="154" textAnchor="middle" fontSize="10.2" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--purple)">
        C: Pager Fires
      </text>

      <rect x="436" y="176" width="354" height="24" rx="5" fill="var(--warn-soft)" stroke="var(--warn-border)" />
      <text x="613" y="192" textAnchor="middle" fontSize="9.5" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--warn)">
        Observing C opens the collider: A=true lowers P(B | C, A)!
      </text>
    </svg>
  );
}

export const probabilitySpacesConditioningTopic: Topic = {
  id: 'probability-spaces-and-conditioning',
  number: '2.1',
  title: 'Probability Spaces, Conditioning & Independence',
  summary:
    'Ground probability rigorously in Kolmogorov’s three axioms on a sample space, derive Union Bounds and Inclusion–Exclusion, formalize conditioning as sample-space restriction and the Law of Total Probability (LOTP), and distinguish marginal vs. conditional independence.',
  status: 'ready',
  sections: [
    {
      id: 'kolmogorov-axioms-and-spaces',
      number: '2.1.1',
      title: 'Kolmogorov Axioms, Sample Spaces & Event Calculus',
      depth: 'concept',
      summary:
        'Define the probability triple (Ω, ℱ, P), understand why countable additivity prevents paradoxes, and derive complements, monotonicity, Inclusion–Exclusion, and Boole’s Union Bound.',
      prerequisites: ['Chapter 1 (probstat-06-comb-rv-basics): Sample Spaces, Counting & Conditioning Trees'],
      terms: [
        'Sample Space (Ω)',
        'Sigma-Algebra (σ-algebra ℱ)',
        'Kolmogorov Axioms',
        'Inclusion–Exclusion Principle',
        'Boole’s Union Bound',
      ],
      slides: [
        {
          id: 'probability-triple-and-axioms',
          title: 'The Probability Triple (Ω, ℱ, P) & Kolmogorov’s Three Axioms',
          subtitle:
            'Turning vague "chance" into exact measure theory over a Sample Space (Ω), Event Family (ℱ), and Measure (P)',
          tag: 'Concept · Axiomatic Foundation',
          fragments: 3,
          takeaway:
            'Every rule of probability—from Union Bounds to Bayes’ Theorem—follows algebraically from non-negativity P(A) ≥ 0, unit mass P(Ω) = 1, and countable additivity on disjoint events.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
              <ProbabilityTripleSvg />
              <div className="lab-grid-3">
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box">
                    <div className="panel-box-title" style={{ textTransform: 'none' }}>
                      1. Sample Space (Ω) &amp; Outcomes (ω)
                    </div>
                    <p style={{ margin: 0, fontSize: '0.82rem', color: 'var(--text-secondary)' }}>
                      <MathFormula tex="\Omega" /> is the set of <strong>all</strong> mutually exclusive outcomes{' '}
                      <MathFormula tex="\omega" /> of an experiment (e.g., all <MathFormula tex="2^n" /> bitstrings or
                      real-valued packet latencies). Exactly one <MathFormula tex="\omega \in \Omega" /> occurs.
                    </p>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box">
                    <div className="panel-box-title" style={{ textTransform: 'none' }}>
                      2. Event Sigma-Algebra (σ-algebra ℱ)
                    </div>
                    <p style={{ margin: 0, fontSize: '0.82rem', color: 'var(--text-secondary)' }}>
                      An <strong>event</strong> <MathFormula tex="A \in \mathcal{F}" /> is a subset of{' '}
                      <MathFormula tex="\Omega" />. <MathFormula tex="\mathcal{F}" /> is closed under complements and
                      countable unions (finite spaces use <MathFormula tex="\mathcal{F} = 2^\Omega" />; continuous spaces
                      restrict to Borel sets).
                    </p>
                  </div>
                </Fragment>
                <Fragment index={3} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--ok-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--ok)' }}>
                      3. Probability Measure (P)
                    </div>
                    <p style={{ margin: 0, fontSize: '0.82rem', color: 'var(--text-secondary)' }}>
                      <MathFormula tex="P : \mathcal{F} \to [0, 1]" /> assigns mass satisfying{' '}
                      <MathFormula tex="P(A) \ge 0" />, <MathFormula tex="P(\Omega) = 1" />, and{' '}
                      <MathFormula tex="P(\bigsqcup_{i=1}^\infty A_i) = \sum_{i=1}^\infty P(A_i)" /> for pairwise
                      disjoint events.
                    </p>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                Notice how cleanly this builds on Chapter 1&rsquo;s coin-and-dice sample spaces: before Andrei
                Kolmogorov&rsquo;s 1933 monograph, probability was split between combinatorial counting tricks
                (&ldquo;favorable outcomes divided by equally likely cases&rdquo;) and continuous density paradoxes.
                Read the right panel of the diagram above from top to bottom—every theorem in probability derives from
                those three axioms:
              </p>
              <ul>
                <li>
                  <strong>Axiom 1 (Non-Negativity):</strong> No event can ever have negative probability mass.
                </li>
                <li>
                  <strong>Axiom 2 (Unit Normalization):</strong> Total mass across the entire sample space{' '}
                  <MathFormula tex="\Omega" /> equals exactly <MathFormula tex="1" />.
                </li>
                <li>
                  <strong>Axiom 3 (Countable Additivity):</strong> For infinitely many pairwise disjoint events{' '}
                  <MathFormula tex="A_1, A_2, \dots" />, the probability of their union equals the sum of their
                  probabilities. This is crucial for randomized algorithms (like retry loops) that can run arbitrarily
                  many steps, letting <MathFormula tex="\sum_{k=1}^\infty 2^{-k} = 1" /> work rigorously.
                </li>
              </ul>
              <Callout kind="invariant" title="Probability Zero ≠ Impossible">
                For a continuous uniform random float <MathFormula tex="X \in [0, 1]" />, every single exact point{' '}
                <MathFormula tex="x_0" /> has <MathFormula tex="P(X = x_0) = 0" />, yet one of them still occurs! If
                only finite additivity held, summing zero across uncountably many points would create a contradiction;
                restricting to countable unions keeps the axioms airtight.
              </Callout>
            </>
          ),
          terms: ['Sample Space (Ω)', 'Sigma-Algebra (σ-algebra ℱ)', 'Kolmogorov Axioms'],
          references: [
            {
              label: 'Foundations of the Theory of Probability (Grundbegriffe der Wahrscheinlichkeitsrechnung)',
              authors: 'Kolmogorov, A. N.',
              venue: 'Springer (1933) / Chelsea Publishing English ed.',
              year: 1950,
            },
            {
              label: 'Introduction to Probability (2nd ed.) — Chapter 1',
              authors: 'Blitzstein, J. K. & Hwang, J.',
              venue: 'Chapman & Hall/CRC',
              year: 2019,
            },
          ],
        },
        {
          id: 'derived-laws-and-inclusion-exclusion',
          title: 'Derived Laws: Complements, Inclusion–Exclusion & Union Bound',
          subtitle:
            'Every probability bound used in randomized algorithms and distributed Service Level Agreements (SLAs) is proved from disjoint decomposition',
          tag: 'Concept · Algebraic Consequences',
          takeaway:
            'Splitting overlapping events into disjoint pieces proves P(A ∪ B) = P(A) + P(B) − P(A ∩ B) and Boole’s Union Bound P(⋃ Aᵢ) ≤ ∑ P(Aᵢ) with zero independence assumptions.',
          visual: (
            <Derivation
              title="Deriving Core Event Laws Directly From Kolmogorov’s Axioms"
              revealAllByDefault={false}
              steps={[
                {
                  label: 'Step 1 — Complement Rule via Disjoint Partition Ω = A ⊔ Aᶜ',
                  tex: '1 = P(\\Omega) = P(A \\sqcup A^c) = P(A) + P(A^c) \\implies P(A^c) = 1 - P(A)',
                  note: 'Since A and Aᶜ are disjoint and cover Ω, Axioms 2 and 3 yield P(Aᶜ) = 1 − P(A), and P(∅) = 1 − P(Ω) = 0.',
                },
                {
                  label: 'Step 2 — Monotonicity (A ⊆ B ⇒ P(A) ≤ P(B))',
                  tex: 'B = A \\sqcup (B \\setminus A) \\implies P(B) = P(A) + \\underbrace{P(B \\setminus A)}_{\\ge\\, 0} \\ge P(A)',
                  note: 'Axiom 1 ensures P(B \\ A) ≥ 0, proving P(A) ≤ P(B) ≤ 1 for all events.',
                },
                {
                  label: 'Step 3 — Inclusion–Exclusion for Two Events',
                  tex: 'A \\cup B = A \\sqcup (B \\setminus A),\\quad B = (A \\cap B) \\sqcup (B \\setminus A) \\implies P(A \\cup B) = P(A) + P(B) - P(A \\cap B)',
                  note: 'Adding P(A) + P(B) double-counts the overlap A ∩ B, so subtracting P(A ∩ B) once restores exactness.',
                },
                {
                  label: 'Step 4 — Boole’s Union Bound (Any Dependency Structure)',
                  tex: 'P\\!\\left(\\bigcup_{i=1}^n A_i\\right) \\le \\sum_{i=1}^n P(A_i)',
                  note: 'Define disjoint slices B₁ = A₁ and Bₖ = Aₖ \\ (A₁ ∪ … ∪ Aₖ₋₁) ⊆ Aₖ. By Axiom 3 and Step 2, ∑ P(Bₖ) ≤ ∑ P(Aₖ) — no independence needed!',
                },
              ]}
            />
          ),
          notes: (
            <>
              <p>
                Notice why <strong>Boole’s Union Bound</strong> is the workhorse of randomized algorithms and systems
                reliability: suppose a distributed request touches <MathFormula tex="k = 20" /> microservices, and you do
                not know whether their failures are correlated (shared power rack, shared database lock) or independent.
                If each service fails with probability <MathFormula tex="\le 0.001" />, the Union Bound unconditionally
                guarantees overall failure probability is <MathFormula tex="\le 20 \times 0.001 = 0.02" />.
              </p>
              <Callout kind="pitfall" title="Never Add Probabilities Without Checking Disjointness">
                If service A fails 30% of the time and service B fails 30% of the time, the probability that at least
                one fails is NOT automatically 60%, and with 4 such services it is certainly NOT 120%! Overlap{' '}
                <MathFormula tex="P(A \cap B)" /> must be subtracted, or the Union Bound used strictly as an{' '}
                <em>upper</em> bound.
              </Callout>
            </>
          ),
          terms: ['Inclusion–Exclusion Principle', 'Boole’s Union Bound'],
          references: [
            {
              label: 'Introduction to Probability (2nd ed.) — Section 1.1',
              authors: 'Bertsekas, D. P. & Tsitsiklis, J. N.',
              venue: 'Athena Scientific',
              year: 2008,
            },
          ],
        },
        {
          id: 'check-axioms-union-bound',
          title: 'Diagnostic Check: Union Bound vs. Overlap & Complements',
          subtitle: 'Predict → Observe → Explain (POE)',
          tag: 'Retrieval Check · Section 2.1.1',
          takeaway:
            'Boole’s Union Bound P(A ∪ B ∪ C) ≤ P(A) + P(B) + P(C) always holds regardless of correlation, while exact union probability requires subtracting overlaps.',
          visual: (
            <CheckQuestion
              scenario="A request invokes three downstream Remote Procedure Calls (RPCs: A, B, C) whose failure probabilities are P(Fail_A) = 0.02, P(Fail_B) = 0.03, and P(Fail_C) = 0.05. Their failures may be correlated due to shared network switches, so the joint distribution is unknown."
              prompt="What is the tightest upper bound on P(Fail_A ∪ Fail_B ∪ Fail_C) guaranteed to hold regardless of how A, B, and C correlate?"
              options={[
                {
                  id: 'a',
                  label: '1 − (0.98 × 0.97 × 0.95) ≈ 0.0968',
                  detail: 'Assumes A, B, and C fail independently.',
                },
                {
                  id: 'b',
                  label: '0.02 + 0.03 + 0.05 = 0.10 (Boole’s Union Bound)',
                  detail: 'Holds for arbitrary positive, zero, or negative dependence.',
                },
                {
                  id: 'c',
                  label: 'max(0.02, 0.03, 0.05) = 0.05',
                  detail: 'That is the tightest LOWER bound on the union, not the upper bound.',
                },
                {
                  id: 'd',
                  label: '0.02 × 0.03 × 0.05 = 0.00003',
                  detail: 'Under-estimates by multiplying marginals (which only applies to intersection under independence).',
                },
              ]}
              correctId="b"
              explanation="By Boole’s Union Bound, P(Fail_A ∪ Fail_B ∪ Fail_C) ≤ 0.02 + 0.03 + 0.05 = 0.10 regardless of dependence, and equality 0.10 is actually achievable if the three failure events are mutually disjoint! Option A assumes independence (if failures are negatively correlated, e.g. mutually exclusive, true union probability is 0.10 > 0.0968), while Option C is the lower bound max P(Fail_i)."
            />
          ),
          notes: (
            <>
              <p>
                Notice the dual bounds for any events with unknown correlation: by monotonicity,{' '}
                <MathFormula tex="\max_i P(A_i) \le P(\bigcup_i A_i) \le \sum_i P(A_i)" />! When events are positively
                correlated (they tend to fail together), the true union sits closer to <MathFormula tex="\max_i P(A_i)" />;
                when they are mutually exclusive, it hits <MathFormula tex="\sum_i P(A_i)" />.
              </p>
            </>
          ),
        },
      ],
    },
    {
      id: 'conditioning-and-total-probability',
      number: '2.1.2',
      title: 'Conditional Probability, Chain Rule & Law of Total Probability',
      depth: 'mechanism',
      summary:
        'Interpret conditioning P(A | B) as restricting and renormalizing the sample space, chain conditionals via the Multiplication Rule, and marginalize unknown states using the Law of Total Probability (LOTP).',
      prerequisites: ['Section 2.1.1 (Kolmogorov Axioms)'],
      terms: [
        'Conditional Probability P(A | B)',
        'Chain Rule of Probability',
        'Law of Total Probability (LOTP)',
        'Partition of Sample Space',
      ],
      slides: [
        {
          id: 'conditional-probability-shrinking-universe',
          title: 'Conditioning as Restricting the Sample Space (Ω → B)',
          subtitle:
            'How new evidence shrinks the universe of possible worlds and chains joint probabilities sequentially',
          tag: 'Mechanism · Conditioning & Chain Rule',
          fragments: 2,
          takeaway:
            'P(A | B) = P(A ∩ B) / P(B) renormalizes the surviving outcomes in B to total mass 1, and iterating this definition yields the exact Chain Rule for any joint event.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
              <ConditioningUniverseSvg />
              <div className="lab-grid-2">
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box">
                    <div className="panel-box-title">1. Definition &amp; Well-Definedness</div>
                    <p style={{ margin: 0, fontSize: '0.82rem', color: 'var(--text-secondary)' }}>
                      Whenever <MathFormula tex="P(B) &gt; 0" />,{' '}
                      <MathFormula tex="P(A \mid B) = \frac{P(A \cap B)}{P(B)}" />. Everything outside{' '}
                      <MathFormula tex="B" /> becomes impossible, and relative proportions inside <MathFormula tex="B" />{' '}
                      stay unchanged. Crucially, <MathFormula tex="P(A \mid B) \neq P(B \mid A)" /> in general!
                    </p>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--accent-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--accent)' }}>
                      2. Multiplication &amp; Chain Rule
                    </div>
                    <p style={{ margin: 0, fontSize: '0.82rem', color: 'var(--text-secondary)' }}>
                      Rearranging gives <MathFormula tex="P(A \cap B) = P(B)\,P(A \mid B)" />. Repeating for{' '}
                      <MathFormula tex="n" /> events yields the exact <strong>Chain Rule</strong>:{' '}
                      <MathFormula tex="P(A_1 \cap \dots \cap A_n) = \prod_{k=1}^n P(A_k \mid A_1, \dots, A_{k-1})" />.
                    </p>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                Notice that the <strong>Chain Rule of Probability</strong> requires zero independence assumptions—it is
                purely an algebraic telescoping identity! In fact, modern autoregressive Large Language Models (LLMs)
                factorize the probability of an entire <MathFormula tex="n" />-token sequence using this exact identity:{' '}
                <MathFormula tex="P(w_1, \dots, w_n) = \prod_{t=1}^n P(w_t \mid w_1, \dots, w_{t-1})" />.
              </p>
              <Callout kind="pitfall" title="Prosecutor’s Fallacy: Confusing P(A | B) With P(B | A)">
                Suppose <MathFormula tex="A" /> = "defendant is innocent" and <MathFormula tex="B" /> = "DNA profile
                matches". Even if <MathFormula tex="P(B \mid A) = 10^{-6}" /> is tiny, that does NOT mean{' '}
                <MathFormula tex="P(A \mid B) = 10^{-6}" />! Inverting the conditional requires Bayes’ Theorem and the
                prior <MathFormula tex="P(A)" /> (Section 2.2.1).
              </Callout>
            </>
          ),
          terms: ['Conditional Probability P(A | B)', 'Chain Rule of Probability'],
          references: [
            {
              label: 'Introduction to Probability (2nd ed.) — Section 2.1–2.2',
              authors: 'Blitzstein, J. K. & Hwang, J.',
              venue: 'Chapman & Hall/CRC',
              year: 2019,
            },
          ],
        },
        {
          id: 'law-of-total-probability-partition',
          title: 'Law of Total Probability (LOTP): Divide-and-Conquer Over a Partition',
          subtitle:
            'Computing an unconditional probability P(E) by conditioning on mutually exclusive hidden regimes Hᵢ',
          tag: 'Mechanism · Marginalization',
          takeaway:
            'If H₁, …, Hₖ partition Ω into disjoint exhaustive cases, the Law of Total Probability (LOTP) computes P(E) = ∑ P(E | Hᵢ) P(Hᵢ) as a prior-weighted average.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.8rem' }}>
              <TotalProbabilityPartitionSvg />
              <Derivation
                title="Proof of the Law of Total Probability (LOTP)"
                revealAllByDefault={false}
                steps={[
                  {
                    label: 'Step 1 — Partition Requirement',
                    tex: '\\Omega = \\bigsqcup_{i=1}^k H_i \\quad (H_i \\cap H_j = \\emptyset \\text{ for } i \\neq j,\\; P(H_i) &gt; 0)',
                    note: 'The hypotheses H₁, …, Hₖ are mutually exclusive and collectively exhaustive (every outcome belongs to exactly one Hᵢ).',
                  },
                  {
                    label: 'Step 2 — Slice Target Event E Across the Partition',
                    tex: 'E = E \\cap \\Omega = \\bigsqcup_{i=1}^k (E \\cap H_i)',
                    note: 'Intersecting E with disjoint regions Hᵢ produces disjoint pieces E ∩ Hᵢ.',
                  },
                  {
                    label: 'Step 3 — Apply Axiom 3 + Multiplication Rule',
                    tex: 'P(E) = \\sum_{i=1}^k P(E \\cap H_i) = \\sum_{i=1}^k P(E \\mid H_i)\\, P(H_i)',
                    note: 'P(E) is a convex combination (weighted average) of the conditional probabilities P(E | Hᵢ), weighted by prior P(Hᵢ).',
                  },
                ]}
              />
            </div>
          ),
          notes: (
            <>
              <p>
                Whenever a probability problem feels messy directly—like "What is the probability an HTTP request times
                out?" or "What is the probability a randomized quicksort pivot splits cleanly?"—introduce a natural{' '}
                <strong>partition</strong> <MathFormula tex="H_1, \dots, H_k" /> (which cache tier served it, or which
                element was picked as pivot) and apply the Law of Total Probability (LOTP).
              </p>
              <p>
                Remember also the <strong>conditional form</strong> of LOTP: for any extra background event{' '}
                <MathFormula tex="C" />, <MathFormula tex="P(E \mid C) = \sum_i P(E \mid H_i, C)\,P(H_i \mid C)" />{' '}
                because <MathFormula tex="P(\cdot \mid C)" /> itself obeys all three Kolmogorov axioms!
              </p>
            </>
          ),
          terms: ['Law of Total Probability (LOTP)', 'Partition of Sample Space'],
          references: [
            {
              label: 'Introduction to Probability (2nd ed.) — Section 1.4',
              authors: 'Bertsekas, D. P. & Tsitsiklis, J. N.',
              venue: 'Athena Scientific',
              year: 2008,
            },
          ],
        },
      ],
    },
    {
      id: 'independence-vs-conditional-independence',
      number: '2.1.3',
      title: 'Independence, Conditional Independence & Explaining Away',
      depth: 'internals',
      summary:
        'Separate true statistical independence from disjointness, analyze Common Cause (fork) vs. Common Effect (collider) Directed Acyclic Graphs (DAGs), and verify why pairwise independence does not imply mutual independence.',
      prerequisites: ['Section 2.1.2 (Conditional Probability & LOTP)'],
      terms: [
        'Statistical Independence (A ⊥ B)',
        'Conditional Independence (A ⊥ B | C)',
        'Explaining Away (Berkson’s Paradox)',
        'Pairwise vs. Mutual Independence',
      ],
      slides: [
        {
          id: 'marginal-vs-conditional-independence',
          title: 'Independence (A ⊥ B) vs. Conditional Independence (A ⊥ B | C)',
          subtitle:
            'Why conditioning can EITHER destroy correlation (Forks) OR manufacture correlation from thin air (Colliders)',
          tag: 'Internals · Directed Acyclic Graphs (DAGs)',
          fragments: 2,
          takeaway:
            'Marginal independence A ⊥ B neither implies nor is implied by conditional independence A ⊥ B | C: forks become independent given C, while colliders become dependent given C.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
              <ForkVsColliderSvg />
              <div className="lab-grid-2">
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box">
                    <div className="panel-box-title">1. Independence Definition &amp; Disjointness Trap</div>
                    <p style={{ margin: 0, fontSize: '0.82rem', color: 'var(--text-secondary)' }}>
                      Events <MathFormula tex="A, B" /> are <strong>independent</strong> (<MathFormula tex="A \perp B" />)
                      iff <MathFormula tex="P(A \cap B) = P(A)P(B)" /> (equivalently <MathFormula tex="P(A \mid B) = P(A)" />
                      ). Two positive-probability <strong>disjoint</strong> events (<MathFormula tex="P(A \cap B)=0" />)
                      are maximally <em>dependent</em>, never independent!
                    </p>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--purple-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--purple)' }}>
                      2. Conditional Independence &amp; Explaining Away
                    </div>
                    <p style={{ margin: 0, fontSize: '0.82rem', color: 'var(--text-secondary)' }}>
                      <MathFormula tex="A \perp B \mid C" /> means <MathFormula tex="P(A \cap B \mid C) = P(A \mid C)P(B \mid C)" />.
                      In a collider <MathFormula tex="A \to C \leftarrow B" />, independent causes compete once{' '}
                      <MathFormula tex="C" /> is observed: confirming <MathFormula tex="A" /> <em>explains away</em>{' '}
                      <MathFormula tex="C" /> and drops <MathFormula tex="P(B \mid C, A)" />!
                    </p>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                Notice the subtle symmetry in graphical models (Judea Pearl’s Bayesian Networks / Directed Acyclic Graphs
                (DAGs)):
              </p>
              <ul>
                <li>
                  <strong>Fork (<MathFormula tex="A \leftarrow C \rightarrow B" />):</strong> Knowing CPU alert{' '}
                  <MathFormula tex="A" /> makes DB slowdown <MathFormula tex="B" /> more likely because both point to a
                  hidden traffic surge <MathFormula tex="C" />. Once you read the traffic meter <MathFormula tex="C" />,
                  <MathFormula tex="A" /> tells you nothing new about <MathFormula tex="B" />.
                </li>
                <li>
                  <strong>Collider (<MathFormula tex="A \rightarrow C \leftarrow B" />):</strong> Before an outage{' '}
                  <MathFormula tex="C" /> occurs, a buggy code deploy (<MathFormula tex="A" />) and a NIC hardware
                  fault (<MathFormula tex="B" />) are completely independent. Once the pager fires (<MathFormula tex="C=1" />),
                  finding out there was <em>no</em> deploy forces <MathFormula tex="P(B \mid C=1, A=0)" /> way up—and
                  finding out there <em>was</em> a bad deploy "explains away" the outage!
                </li>
              </ul>
            </>
          ),
          terms: [
            'Statistical Independence (A ⊥ B)',
            'Conditional Independence (A ⊥ B | C)',
            'Explaining Away (Berkson’s Paradox)',
          ],
          references: [
            {
              label: 'Probabilistic Reasoning in Intelligent Systems — Chapter 3',
              authors: 'Pearl, J.',
              venue: 'Morgan Kaufmann',
              year: 1988,
            },
          ],
        },
        {
          id: 'pairwise-vs-mutual-and-bayesian-nets',
          title: 'Pairwise vs. Mutual Independence & Naive Bayes Factorization',
          subtitle:
            'Why 2-way parity checks fool naive assumptions—and how conditional independence makes high-dimensional inference tractable',
          tag: 'Internals · Factorizations',
          takeaway:
            'Pairwise independence (Aᵢ ⊥ Aⱼ for all i ≠ j) does NOT guarantee mutual independence (needed for hash families vs. joint products), while Naive Bayes assumes features are conditionally independent given the label.',
          visual: (
            <CodeWalkthrough
              title="Exclusive OR (XOR) Parity Counterexample & Naive Bayes Conditional Factorization"
              filename="independence_structures.py"
              language="python"
              code={`# 1. Pairwise Independent, NOT Mutually Independent (XOR Parity)
# Toss two independent fair bits X1, X2 in {0, 1}; set X3 = X1 ^ X2
outcomes = [(0, 0, 0), (0, 1, 1), (1, 0, 1), (1, 1, 0)]  # each prob 1/4

# Check pairwise: P(X1=1, X3=1) = 1/4 == P(X1=1)*P(X3=1) = (1/2)*(1/2)
# Check triple:   P(X1=1, X2=1, X3=1) = 0 != (1/2)*(1/2)*(1/2) = 1/8!

# 2. Naive Bayes Factorization: P(x1..xd | Y) = prod_j P(xj | Y)
def log_posterior_unnormalized(prior_y, feat_probs_given_y, x_vec):
    import math
    score = math.log(prior_y)
    for x_j, p_j_given_y in zip(x_vec, feat_probs_given_y):
        score += math.log(p_j_given_y if x_j == 1 else 1.0 - p_j_given_y)
    return score`}
              steps={[
                {
                  title: '1. Uniform 2-Bit Sample Space (Size 4)',
                  lines: [1, 2, 3],
                  tag: 'Sample Space Ω',
                  explanation:
                    'X1 and X2 are independent fair coins, and X3 = X1 XOR X2. Every triple in outcomes has exact probability 1/4, and each individual bit has marginal probability 1/2.',
                },
                {
                  title: '2. Pairwise Checks Pass, Triple Product Fails',
                  lines: [5, 6],
                  tag: 'Pairwise ≠ Mutual',
                  explanation:
                    'Every pair (X1, X2), (X1, X3), and (X2, X3) is independent with joint probability 1/4 = (1/2)(1/2). Yet knowing X1=1 and X2=1 forces X3=0, so P(1, 1, 1) = 0 ≠ 1/8! Mutual independence of n events requires checking all 2ⁿ − n − 1 subsets of size ≥ 2.',
                },
                {
                  title: '3. Why Systems Engineers Care: 2-Universal Hashing vs. O(2ᵈ) Tables',
                  lines: [8, 9, 10, 11, 12, 13],
                  tag: 'Complexity Collapse',
                  explanation:
                    'Full joint distributions over d binary features need 2ᵈ − 1 parameters. Naive Bayes assumes features are conditionally independent given class Y (Xᵢ ⊥ Xⱼ | Y), shrinking O(2ᵈ) parameters down to O(d) per class!',
                },
              ]}
            />
          ),
          notes: (
            <>
              <p>
                Notice the algorithmic payoff of separating <strong>pairwise independence</strong> from{' '}
                <strong>mutual independence</strong>: many randomized algorithms (such as 2-universal hashing in hash
                tables and Count-Min Sketches, or Chebyshev tail bounds in Chapter 4) ONLY need <em>pairwise</em>{' '}
                independence, which requires just <MathFormula tex="2" /> random seeds instead of <MathFormula tex="n" />!
                Conversely, exponential Chernoff bounds (Chapter 4) require <em>full mutual independence</em>.
              </p>
              <Callout kind="production" title="Why Naive Bayes Still Classifies Well Despite Dependent Features">
                Word occurrences in emails (like <code>"free"</code> and <code>"discount"</code>) are clearly correlated,
                violating exact <MathFormula tex="X_i \perp X_j \mid Y" />. Yet Naive Bayes often keeps high{' '}
                <strong>decision accuracy</strong> because pushing log-odds slightly past the true score still places
                the sample on the right side of the classification threshold—even though its raw probability estimates
                become overconfident (near 0.00 or 1.00).
              </Callout>
            </>
          ),
          terms: ['Pairwise vs. Mutual Independence', 'Conditional Independence (A ⊥ B | C)'],
          references: [
            {
              label: 'Probability and Computing: Randomization and Probabilistic Techniques (2nd ed.)',
              authors: 'Mitzenmacher, M. & Upfal, E.',
              venue: 'Cambridge University Press',
              year: 2017,
            },
          ],
        },
        {
          id: 'check-conditional-independence',
          title: 'Diagnostic Check: Marginal vs. Conditional Independence',
          subtitle: 'Predict → Observe → Explain (POE)',
          tag: 'Retrieval Check · Section 2.1.3',
          takeaway:
            'Observing a common effect (collider) couples two previously independent causes ("Explaining Away"), whereas observing a common cause (fork) decouples its effects.',
          visual: (
            <CheckQuestion
              scenario="A server triggers an Error_500 alert (C) whenever EITHER an Auth_Token_Bug (A) OR a Cache_Eviction_Storm (B) occurs. Before looking at logs, A and B occur independently with P(A) = 0.01 and P(B) = 0.01."
              prompt="Now the Error_500 alert (C) fires, and on-call engineers immediately discover Auth_Token_Bug (A = true). How does P(B | C, A) compare to the prior P(B) = 0.01 (and to P(B | C))?"
              options={[
                {
                  id: 'a',
                  label: 'P(B | C, A) drops back down toward 0.01 (much lower than P(B | C)), because A explains away C',
                  detail: 'A and B were independent marginally, became coupled upon observing C, and A=true removes the surprise of C.',
                },
                {
                  id: 'b',
                  label: 'P(B | C, A) > P(B | C) because A and B share a positive correlation through C',
                  detail: 'In a collider A → C ← B, knowing one cause is present reduces (not raises) the posterior on the competing cause.',
                },
                {
                  id: 'c',
                  label: 'P(B | C, A) = P(B | C) always, since A and B are independent causes',
                  detail: 'Marginal independence A ⊥ B does NOT imply conditional independence A ⊥ B | C.',
                },
                {
                  id: 'd',
                  label: 'P(B | C, A) = 0 exactly because two bugs cannot happen at the same time',
                  detail: 'Unless A and B are explicitly mutually exclusive, both can still co-occur with nonzero probability.',
                },
              ]}
              correctId="a"
              explanation="This is a classic collider (A → C ← B). Marginally, P(B) = 0.01. Observing C alone jumps P(B | C) ≈ 0.502 (either A or B must have caused the alert!). Once A = true is confirmed, the alert is already explained, so P(B | C, A) drops right back down to 0.01 (since A and B are independent given A guarantees C=1)!"
            />
          ),
          notes: (
            <>
              <p>
                Verify the exact arithmetic for an OR-gate collider <MathFormula tex="C = A \lor B" /> when{' '}
                <MathFormula tex="P(A) = P(B) = 0.01" /> independently: <MathFormula tex="P(C) = 1 - 0.99^2 = 0.0199" />,
                so <MathFormula tex="P(B \mid C) = 0.01 / 0.0199 \approx 0.5025" />. Yet if <MathFormula tex="A=1" />, then{' '}
                <MathFormula tex="C=1" /> holds deterministically, leaving{' '}
                <MathFormula tex="P(B \mid C, A) = P(B \mid A) = P(B) = 0.01" />!
              </p>
            </>
          ),
        },
      ],
    },
  ],
};
