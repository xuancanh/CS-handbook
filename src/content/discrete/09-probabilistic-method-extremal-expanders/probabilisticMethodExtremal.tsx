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

function MaxCutCoinFlipSvg() {
  const nodes = [
    { id: 'A', x: 86, y: 74, coin: 'H → L', tone: 'accent' },
    { id: 'B', x: 226, y: 74, coin: 'T → R', tone: 'teal' },
    { id: 'C', x: 226, y: 158, coin: 'T → R', tone: 'teal' },
    { id: 'D', x: 86, y: 158, coin: 'H → L', tone: 'accent' },
  ];
  const edges = [
    { a: 0, b: 1, cut: true },
    { a: 1, b: 2, cut: false },
    { a: 2, b: 3, cut: true },
    { a: 3, b: 0, cut: false },
    { a: 0, b: 2, cut: true },
    { a: 1, b: 3, cut: true },
  ];

  return (
    <svg
      viewBox="0 0 820 218"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 820, margin: '0 auto' }}
      role="img"
      aria-label="K4 coin-flip bipartition showing 4 cut edges and linearity of expectation E[Cut] = m/2 = 3"
    >
      {/* Left: Coin-flip graph */}
      <rect x="12" y="10" width="322" height="198" rx="10" fill="var(--bg-elevated)" stroke="var(--accent)" strokeWidth="1.5" />
      <text x="26" y="32" fontSize="11" fontWeight="700" fill="var(--accent)">
        K₄ Random Coin-Flip Bipartition (m = 6)
      </text>

      <line x1="156" y1="44" x2="156" y2="188" stroke="var(--ok)" strokeWidth="1.6" strokeDasharray="4 3" />

      {edges.map((e, idx) => {
        const na = nodes[e.a];
        const nb = nodes[e.b];
        return (
          <line
            key={`k4-e-${idx}`}
            x1={na.x}
            y1={na.y}
            x2={nb.x}
            y2={nb.y}
            stroke={e.cut ? 'var(--ok)' : 'var(--border-strong)'}
            strokeWidth={e.cut ? 2.4 : 1.4}
            strokeDasharray={e.cut ? undefined : '3 3'}
          />
        );
      })}

      {nodes.map((n) => (
        <g key={n.id}>
          <circle cx={n.x} cy={n.y} r="19" fill={`var(--${n.tone}-soft)`} stroke={`var(--${n.tone})`} strokeWidth="2" />
          <text x={n.x} y={n.y + 4} textAnchor="middle" fontSize="11.5" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
            {n.id}
          </text>
          <text x={n.x} y={n.y < 110 ? n.y - 24 : n.y + 30} textAnchor="middle" fontSize="8.2" fontWeight="700" fontFamily="var(--font-mono)" fill={`var(--${n.tone})`}>
            {n.coin}
          </text>
        </g>
      ))}

      {/* Right: Expectation Bridge */}
      <rect x="348" y="10" width="460" height="198" rx="10" fill="var(--bg-elevated)" stroke="var(--border-strong)" strokeWidth="1.5" />
      <text x="364" y="32" fontSize="11" fontWeight="700" fill="var(--text)">
        The Probabilistic Existence Principle (Averaging Argument)
      </text>

      <rect x="364" y="46" width="428" height="44" rx="7" fill="var(--accent-soft)" stroke="var(--accent-border)" />
      <text x="378" y="64" fontSize="9.8" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--accent)">
        1. Flip p = 1/2 coin per vertex: P(e ∈ Cut) = 2 · (1/2) · (1/2) = 1/2
      </text>
      <text x="378" y="81" fontSize="8.6" fill="var(--text-secondary)">
        Note: Indicators X_e share vertices (NOT mutually independent)—linearity ignores dependence!
      </text>

      <rect x="364" y="100" width="428" height="44" rx="7" fill="var(--teal-soft)" stroke="var(--teal-border)" />
      <text x="378" y="118" fontSize="9.8" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--teal)">
        2. E[Cut] = Σ_{'{e ∈ E}'} E[X_e] = m · (1/2) = 6/2 = 3.0
      </text>
      <text x="378" y="135" fontSize="8.6" fill="var(--text-secondary)">
        Average over all 2ⁿ partitions equals m/2; for K₄ shown, {`{A,D}|{B,C}`} cuts 4 edges!
      </text>

      <rect x="364" y="154" width="428" height="42" rx="7" fill="var(--ok-soft)" stroke="var(--ok-border)" />
      <text x="578" y="179" textAnchor="middle" fontSize="9.8" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--ok)">
        min(X) ≤ E[X] ≤ max(X)  ⇒  ∃ deterministic cut ≥ ⌈m/2⌉!
      </text>
    </svg>
  );
}

function AlterationCaroWeiSvg() {
  return (
    <svg
      viewBox="0 0 820 212"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 820, margin: '0 auto' }}
      role="img"
      aria-label="Two-stage Alteration method: sample vertices with probability p, then delete one endpoint per surviving edge"
    >
      <rect x="12" y="10" width="252" height="192" rx="10" fill="var(--bg-elevated)" stroke="var(--accent)" strokeWidth="1.5" />
      <text x="26" y="32" fontSize="10.5" fontWeight="700" fill="var(--accent)">
        Stage 1: Random Sample S
      </text>
      <text x="26" y="52" fontSize="8.6" fill="var(--text-secondary)">
        Keep each vertex v ∈ V independently w.p. p.
      </text>
      <rect x="26" y="68" width="224" height="54" rx="7" fill="var(--accent-soft)" stroke="var(--accent-border)" />
      <text x="138" y="90" textAnchor="middle" fontSize="9.6" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
        E[|S|] = n · p
      </text>
      <text x="138" y="109" textAnchor="middle" fontSize="8.4" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        Surviving edges: E[e(S)] = m · p²
      </text>
      <text x="138" y="152" textAnchor="middle" fontSize="8.4" fill="var(--text-muted)">
        S is NOT independent yet:
      </text>
      <text x="138" y="168" textAnchor="middle" fontSize="8.4" fill="var(--warn)">
        some internal edges survive!
      </text>

      <rect x="284" y="10" width="252" height="192" rx="10" fill="var(--bg-elevated)" stroke="var(--warn)" strokeWidth="1.5" />
      <text x="298" y="32" fontSize="10.5" fontWeight="700" fill="var(--warn)">
        Stage 2: Alter (Delete 1/Edge)
      </text>
      <text x="298" y="52" fontSize="8.6" fill="var(--text-secondary)">
        For every surviving edge in S, delete 1 endpoint.
      </text>
      <rect x="298" y="68" width="224" height="54" rx="7" fill="var(--warn-soft)" stroke="var(--warn-border)" />
      <text x="410" y="90" textAnchor="middle" fontSize="9.6" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
        |I| ≥ |S| − e(S)
      </text>
      <text x="410" y="109" textAnchor="middle" fontSize="8.4" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        E[|I|] ≥ n·p − m·p²
      </text>
      <text x="410" y="152" textAnchor="middle" fontSize="8.4" fill="var(--text-muted)">
        Maximize over p ∈ [0, 1]:
      </text>
      <text x="410" y="168" textAnchor="middle" fontSize="8.8" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
        p* = n / (2m) = 1 / d̄  ⇒  α(G) ≥ n²/(4m)
      </text>

      <rect x="556" y="10" width="252" height="192" rx="10" fill="var(--bg-elevated)" stroke="var(--ok)" strokeWidth="1.5" />
      <text x="570" y="32" fontSize="10.5" fontWeight="700" fill="var(--ok)">
        Tighter: Caro–Wei Permute
      </text>
      <text x="570" y="52" fontSize="8.6" fill="var(--text-secondary)">
        Pick random order π of V; keep v iff first in N[v].
      </text>
      <rect x="570" y="68" width="224" height="54" rx="7" fill="var(--ok-soft)" stroke="var(--ok-border)" />
      <text x="682" y="90" textAnchor="middle" fontSize="9.4" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--ok)">
        P(v ∈ I) = 1 / (deg(v) + 1)
      </text>
      <text x="682" y="109" textAnchor="middle" fontSize="8.4" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        α(G) ≥ Σ_{'{v∈V}'} 1 / (d_v + 1)
      </text>
      <text x="682" y="152" textAnchor="middle" fontSize="8.4" fill="var(--text-muted)">
        Zero conflicts by construction!
      </text>
      <text x="682" y="168" textAnchor="middle" fontSize="8.4" fontFamily="var(--font-mono)" fill="var(--ok)">
        2× tighter: ≥ n / (d̄ + 1)
      </text>
    </svg>
  );
}

function DependencyGraphLllSvg() {
  return (
    <svg
      viewBox="0 0 820 212"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 820, margin: '0 auto' }}
      role="img"
      aria-label="Comparison of Union Bound failing at m*p > 1 versus Lovasz Local Lemma bounded dependency neighborhood"
    >
      <rect x="12" y="10" width="386" height="192" rx="10" fill="var(--bg-elevated)" stroke="var(--danger)" strokeWidth="1.5" />
      <text x="26" y="32" fontSize="10.8" fontWeight="700" fill="var(--danger)">
        A. Global Union Bound (Blind to Locality)
      </text>
      <text x="26" y="50" fontSize="8.8" fill="var(--text-secondary)">
        Adds all m bad probabilities regardless of independence:
      </text>

      {[0, 1, 2, 3].map((i) => {
        const x = 32 + i * 90;
        return (
          <g key={`ub-${i}`}>
            <rect x={x} y="66" width="76" height="34" rx="6" fill="var(--danger-soft)" stroke="var(--danger)" />
            <text x={x + 38} y="87" textAnchor="middle" fontSize="9.2" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
              P(A_{i + 1}) = p
            </text>
          </g>
        );
      })}
      <text x="205" y="122" textAnchor="middle" fontSize="9.6" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--danger)">
        Σᵢ₌₁ᵐ P(Aᵢ) = m · p  →  ∞  as m → ∞
      </text>
      <rect x="26" y="138" width="358" height="48" rx="7" fill="var(--bg-subtle)" stroke="var(--border)" />
      <text x="205" y="158" textAnchor="middle" fontSize="8.8" fill="var(--text)">
        As soon as m &gt; 1/p, Union Bound outputs ≥ 1 (useless!).
      </text>
      <text x="205" y="175" textAnchor="middle" fontSize="8.4" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        Even when Aᵢ are 100% independent, P(⋂ ¬Aᵢ) = (1−p)ᵐ &gt; 0!
      </text>

      <rect x="412" y="10" width="396" height="192" rx="10" fill="var(--bg-elevated)" stroke="var(--ok)" strokeWidth="1.5" />
      <text x="428" y="32" fontSize="10.8" fontWeight="700" fill="var(--ok)">
        B. Lovász Local Lemma (Dependency Degree ≤ d)
      </text>
      <text x="428" y="50" fontSize="8.8" fill="var(--text-secondary)">
        Each Aᵢ is mutually independent of all V \ Γ(Aᵢ), where |Γ(Aᵢ)| ≤ d:
      </text>

      {/* Star dependency neighborhood */}
      <circle cx="520" cy="106" r="20" fill="var(--accent-soft)" stroke="var(--accent)" strokeWidth="1.8" />
      <text x="520" y="110" textAnchor="middle" fontSize="9.8" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
        Aᵢ
      </text>
      {[
        { x: 454, y: 74, lbl: 'Γ₁' },
        { x: 454, y: 138, lbl: 'Γ₂' },
        { x: 586, y: 106, lbl: 'Γ_d' },
      ].map((nb) => (
        <g key={nb.lbl}>
          <line x1="520" y1="106" x2={nb.x} y2={nb.y} stroke="var(--border-strong)" strokeWidth="1.5" />
          <circle cx={nb.x} cy={nb.y} r="15" fill="var(--teal-soft)" stroke="var(--teal)" />
          <text x={nb.x} y={nb.y + 3.5} textAnchor="middle" fontSize="8.8" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
            {nb.lbl}
          </text>
        </g>
      ))}

      <rect x="622" y="68" width="170" height="72" rx="7" fill="var(--ok-soft)" stroke="var(--ok-border)" />
      <text x="707" y="92" textAnchor="middle" fontSize="9.4" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--ok)">
        e · p · (d + 1) ≤ 1
      </text>
      <text x="707" y="112" textAnchor="middle" fontSize="8.2" fill="var(--text-secondary)">
        Zero dependence on m!
      </text>
      <text x="707" y="128" textAnchor="middle" fontSize="8.2" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        P(⋂ ¬Aᵢ) ≥ (1 − 1/(d+1))ᵐ &gt; 0
      </text>

      <text x="610" y="176" textAnchor="middle" fontSize="8.6" fontFamily="var(--font-mono)" fill="var(--ok)">
        Inductive conditioning: P(Aᵢ | ⋂_{'{j∈S}'} ¬Aⱼ) ≤ e · p · ... stays tiny!
      </text>
    </svg>
  );
}

export const probabilisticMethodExtremalTopic: Topic = {
  id: 'probabilistic-method-extremal-lll',
  number: '8.1',
  title: 'The Probabilistic Method, Extremal Bounds & Lovász Local Lemma',
  summary:
    'Prove deterministic existence without explicit constructions via Linearity of Expectation (Max-Cut m/2), First-Moment Ramsey lower bounds (R(k,k) > 2^{k/2}), Alteration & Turán’s extremal theorem, Second-Moment Chebyshev thresholds, Lovász Local Lemma (LLL), and derandomization via Conditional Expectations.',
  status: 'ready',
  sections: [
    {
      id: 'first-moment-max-cut-ramsey',
      number: '8.1.1',
      title: 'Existence Without Construction: Max-Cut & Ramsey R(k,k) > 2^{k/2}',
      depth: 'concept',
      summary:
        'Use probability as a deterministic counting engine: show every m-edge graph has a cut ≥ ⌈m/2⌉ via linearity of expectation without independence, and prove exponential Ramsey lower bounds R(k,k) > 2^{k/2} via Erdős’s 1947 first-moment method.',
      prerequisites: [
        'Chapter 4 (Binomial Coefficients, Counting & Pigeonhole Principle)',
        'Chapter 7 (Graph Cuts, Cliques & Bipartite Subgraphs)',
      ],
      terms: [
        'Probabilistic Method',
        'Linearity of Expectation',
        'Max-Cut m/2 Bound',
        'First-Moment Method',
        'Ramsey Number R(k, k)',
      ],
      slides: [
        {
          id: 'prob-method-max-cut-coins',
          title: 'First-Principles Intuition: Proving Existence via Coin Flips (Max-Cut ≥ m/2)',
          subtitle: 'If a random construction achieves E[X] ≥ t, at least one concrete deterministic instance achieves X ≥ ⌈t⌉',
          tag: 'Concept · Section 8.1.1',
          fragments: 2,
          takeaway:
            'Linearity of expectation holds WITHOUT independence: flipping fair coins at vertices gives E[Cut] = m/2, proving every m-edge graph contains a bipartite subgraph with at least ⌈m/2⌉ edges.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
              <MaxCutCoinFlipSvg />
              <Fragment index={1}>
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, minmax(0, 1fr))', gap: '0.75rem' }}>
                  <div className="panel-box" style={{ minWidth: 0, borderColor: 'var(--accent-border)' }}>
                    <div className="panel-box-title">Pigeonhole of Expectation</div>
                    <p style={{ margin: 0, fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                      For any finite random variable <MathFormula tex="X" />,{' '}
                      <MathFormula tex="\min X \le \mathbb{E}[X] \le \max X" />. Therefore:
                      <br />• If <MathFormula tex="\mathbb{E}[X] \ge t" />, then{' '}
                      <MathFormula tex="\exists \omega: X(\omega) \ge \lceil t \rceil" /> (integer <MathFormula tex="X" />).
                      <br />• If <MathFormula tex="\mathbb{P}(\text{Bad}) < 1" />, then{' '}
                      <MathFormula tex="\mathbb{P}(\text{Good}) > 0 \implies \exists" /> a valid object!
                    </p>
                  </div>
                  <div className="panel-box" style={{ minWidth: 0, borderColor: 'var(--ok-border)' }}>
                    <div className="panel-box-title">Why Linearity Needs Zero Independence</div>
                    <p style={{ margin: 0, fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                      Let <MathFormula tex="X_e \in \{0,1\}" /> indicate whether edge <MathFormula tex="e=\{u,v\}" /> crosses{' '}
                      <MathFormula tex="(L, R)" />. Notice <MathFormula tex="X_{AB}" /> and <MathFormula tex="X_{AC}" /> are{' '}
                      <em>pairwise independent</em>, yet <MathFormula tex="X_{AB}, X_{BC}, X_{AC}" /> are NOT mutually
                      independent! Still, <MathFormula tex="\mathbb{E}[\sum X_e] = \sum \mathbb{E}[X_e] = \frac{m}{2}" />{' '}
                      holds identically!
                    </p>
                  </div>
                </div>
              </Fragment>
              <Fragment index={2}>
                <Callout kind="invariant" title="Tightening Max-Cut with Balanced Partitions">
                  Flipping coins gives <MathFormula tex="\mathbb{E}[\text{Cut}] = m/2" />. Even better: choosing a uniformly
                  random bipartition of exact size <MathFormula tex="\lfloor n/2 \rfloor" /> vs.{' '}
                  <MathFormula tex="\lceil n/2 \rceil" /> boosts <MathFormula tex="\mathbb{P}(e \text{ cut})" /> to{' '}
                  <MathFormula tex="\frac{\lfloor n/2 \rfloor \lceil n/2 \rceil}{\binom{n}{2}} > \frac{1}{2}" /> (for{' '}
                  <MathFormula tex="K_4" />: <MathFormula tex="4/6 = 2/3 \implies \mathbb{E} = 4" />!).
                </Callout>
              </Fragment>
            </div>
          ),
          notes: (
            <>
              <p>
                Paul Erdős popularized this paradigm: instead of laboriously building a witness by hand, define a clean
                probability space over candidate objects and compute an expectation or failure probability.
              </p>
              <p>
                Crucial mental check: there is <strong>zero randomness</strong> in the theorem’s conclusion—it proves a
                100% deterministic object exists!
              </p>
            </>
          ),
          terms: ['Probabilistic Method', 'Linearity of Expectation', 'Max-Cut m/2 Bound'],
          references: [
            {
              label: 'The Probabilistic Method (4th ed., Ch. 1–2)',
              authors: 'Alon, N. & Spencer, J. H.',
              venue: 'Wiley',
              year: 2016,
            },
          ],
        },
        {
          id: 'first-moment-ramsey-lower-bound',
          title: 'First-Moment Method & Erdős’s Ramsey Lower Bound: R(k, k) > 2^{k/2}',
          subtitle: 'Proving exponential colorings exist despite decades of failure to construct them explicitly',
          tag: 'Concept · Section 8.1.1',
          fragments: 2,
          takeaway:
            'By Markov’s inequality P(X ≥ 1) ≤ E[X], showing E[# monochromatic Kₖ] < 1 for random 2-colorings of Kₙ immediately proves R(k, k) > ⌊2^{k/2}⌋ for all k ≥ 3.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
              <Derivation
                title="Erdős (1947) Proof: R(k, k) > 2^{k/2}"
                revealAllByDefault={false}
                steps={[
                  {
                    label: '1. Random Experiment',
                    tex: 'G = K_n,\\quad \\text{color each of } \\binom{n}{2} \\text{ edges Red or Blue i.i.d. w.p. } \\tfrac{1}{2}',
                    note: 'Small worked check: for k=3, R(3,3)=6 (K₅ pentagon has 0 monochromatic triangles; K₆ forces ≥1).',
                  },
                  {
                    label: '2. Bad-Event Count X',
                    tex: 'X = \\sum_{S \\subseteq V,\\, |S|=k} \\mathbf{1}_{\\{S \\text{ monochromatic}\\}},\\quad \\mathbb{P}(S \\text{ mono}) = 2 \\cdot 2^{-\\binom{k}{2}} = 2^{1 - \\binom{k}{2}}',
                    note: 'A k-subset has k(k−1)/2 edges; all Red gives 2^{-C(k,2)}, all Blue gives 2^{-C(k,2)}.',
                  },
                  {
                    label: '3. First-Moment Bound',
                    tex: '\\mathbb{E}[X] = \\binom{n}{k} 2^{1 - \\frac{k(k-1)}{2}} < \\frac{n^k}{k!} \\cdot \\frac{2}{2^{k(k-1)/2}}',
                    note: 'Apply Markov’s Inequality for non-negative integers: P(X ≥ 1) ≤ E[X]. If E[X] < 1, then P(X = 0) > 0!',
                  },
                  {
                    label: '4. Plug n = ⌊2^{k/2}⌋',
                    tex: '\\mathbb{E}[X] < \\frac{2^{k^2/2}}{k!} \\cdot \\frac{2}{2^{k^2/2 - k/2}} = \\frac{2^{1 + k/2}}{k!} < 1 \\quad (\\forall k \\ge 3)',
                    note: 'Check k=3: 2^{2.5}/6 = 5.66/6 < 1! Hence R(k, k) > ⌊2^{k/2}⌋ (tighter asymptotics give R(k,k) ≥ (1+o(1)) (k / e√2) 2^{k/2}).',
                  },
                ]}
              />
              <Fragment index={1}>
                <Callout kind="pitfall" title="The Explicit Construction Paradox (1947 → 2026)">
                  When <MathFormula tex="k = 100" />, <MathFormula tex="\mathbb{E}[X] < 10^{-142}" />: virtually{' '}
                  <strong>100% of all random 2-colorings</strong> of <MathFormula tex="K_{2^{50}}" /> avoid monochromatic{' '}
                  <MathFormula tex="K_{100}" />! Yet finding a <em>deterministic polynomial-time formula</em> (like an
                  algebraic rule <MathFormula tex="f(u,v)" />) that achieves <MathFormula tex="2^{\Omega(k)}" /> remains
                  one of combinatorics’ deepest open problems—even Chattopadhyay–Zuckerman (STOC 2016) explicit two-source
                  extractors only reach <MathFormula tex="2^{(\log n)^c}" />!
                </Callout>
              </Fragment>
              <Fragment index={2}>
                <Callout kind="research" title="Upper Bound Breakthrough Context (Campos–Griffiths–Morris–Sahasrabudhe 2023)">
                  Upper bounds proved <MathFormula tex="R(k,k) \le \binom{2k-2}{k-1} \approx 4^k / \sqrt{\pi k}" /> since
                  1935 until 2023, when Campos, Griffiths, Morris, and Sahasrabudhe proved the first exponential
                  improvement <MathFormula tex="R(k, k) \le (4 - \varepsilon)^k" /> (<MathFormula tex="\varepsilon \approx 1/128" />)!
                </Callout>
              </Fragment>
            </div>
          ),
          notes: (
            <p>
              Memorize the First-Moment Rule: for any non-negative integer random variable <MathFormula tex="X" />,{' '}
              <MathFormula tex="\mathbb{P}(X \ge 1) \le \mathbb{E}[X]" /> (Markov). Thus showing{' '}
              <MathFormula tex="\mathbb{E}[X] < 1" /> guarantees an outcome with <MathFormula tex="X = 0" />.
            </p>
          ),
          terms: ['First-Moment Method', 'Ramsey Number R(k, k)'],
          references: [
            {
              label: 'Some Remarks on the Theory of Graphs',
              authors: 'Erdős, P.',
              venue: 'Bull. Amer. Math. Soc. 53',
              year: 1947,
            },
            {
              label: 'An Exponential Improvement for Diagonal Ramsey',
              authors: 'Campos, M., Griffiths, S., Morris, R., & Sahasrabudhe, J.',
              venue: 'arXiv:2303.09521',
              year: 2023,
            },
          ],
        },
        {
          id: 'check-first-moment-existence',
          title: 'Diagnostic Check: Linearity of Expectation & First-Moment Existence',
          subtitle: 'Predict → Observe → Explain',
          tag: 'Retrieval Check · Section 8.1.1',
          fragments: 0,
          takeaway:
            'Linearity of expectation requires zero independence, and E[X] < 1 for a non-negative integer X proves P(X = 0) > 0 via Markov.',
          visual: (
            <CheckQuestion
              scenario="A routing engineer models a 3-CNF constraint instance with m = 24 clauses over n = 50 variables, where every clause has exactly 3 distinct literals. Each variable is set True/False independently with probability 1/2."
              prompt="What does the First-Moment Method prove about the expected number of violated clauses E[X] and satisfiability?"
              options={[
                {
                  id: 'a',
                  label: 'Each clause fails w.p. 1/8, so E[X] = 24 × (1/8) = 3; wait—E[X] = 3 ≥ 1 cannot prove 0 violations, ONLY that ≥ 21 clauses can be satisfied simultaneously',
                  detail: 'E[Satisfied] = 24 × 7/8 = 21 ⇒ ∃ assignment satisfying ≥ 21 clauses! To guarantee ALL 24 clauses (X = 0), we would need m ≤ 7 (so E[X] = m/8 < 1) or bounded dependency (LLL)!',
                },
                {
                  id: 'b',
                  label: 'Because E[X] = 3 < 24, at least one assignment satisfies all 24 clauses simultaneously',
                  detail: 'Markov requires E[X] < 1 to guarantee P(X = 0) > 0; E[X] = 3 only guarantees X ≤ 3, not X = 0.',
                },
                {
                  id: 'c',
                  label: 'Linearity cannot be applied because clauses share variables and are dependent',
                  detail: 'Linearity of expectation E[Σ Xᵢ] = Σ E[Xᵢ] ALWAYS holds regardless of variable sharing!',
                },
                {
                  id: 'd',
                  label: 'Each clause fails w.p. 7/8, so E[X] = 21 violated clauses',
                  detail: 'A 3-literal OR clause is satisfied unless all 3 literals are False (1/2³ = 1/8 failure prob, 7/8 success prob).',
                },
              ]}
              correctId="a"
              explanation="Linearity holds even when clauses share variables: each 3-SAT clause fails w.p. 2⁻³ = 1/8, so E[violated] = 24/8 = 3 and E[satisfied] = 21. By the averaging argument, there MUST exist an assignment satisfying at least 21/24 clauses (Max-3-SAT 7/8 approximation!). However, E[X] = 3 is NOT < 1, so First-Moment alone cannot prove X = 0 (all 24 satisfied)—for that we need m < 8 or the Lovász Local Lemma!"
            />
          ),
          notes: (
            <p>
              Notice how this one calculation gives BOTH Håstad’s tight 7/8 Max-3-SAT approximation threshold AND reveals
              the exact barrier where First-Moment stops and LLL begins!
            </p>
          ),
        },
      ],
    },
    {
      id: 'alteration-second-moment-turan',
      number: '8.1.2',
      title: 'Alteration Method, Second-Moment Chebyshev Thresholds & Turán’s Theorem',
      depth: 'mechanism',
      summary:
        'Repair flawed random samples via Alteration (Caro–Wei & independent sets), prove Turán’s extremal theorem ex(n, K_{r+1}) ≤ (1 − 1/r)n²/2, and separate vanishing expectation from true concentration via Chebyshev’s Second-Moment Method.',
      prerequisites: [
        'Section 8.1.1 (Linearity of Expectation & First-Moment Method)',
        'Chapter 4 (Summations & Binomial Identities)',
      ],
      terms: [
        'Alteration Method',
        'Caro–Wei Theorem',
        'Turán’s Theorem',
        'Second-Moment Method (Chebyshev)',
        'Threshold Function',
      ],
      slides: [
        {
          id: 'alteration-method-independent-sets',
          title: 'The Alteration (Sample-and-Delete) Method & Caro–Wei Theorem',
          subtitle: 'When random samples contain a few collisions, deleting one element per conflict salvages a deterministic structure',
          tag: 'Mechanism · Section 8.1.2',
          fragments: 2,
          takeaway:
            'Alteration turns E[|S| − conflicts] into a conflict-free witness: sampling vertices yields α(G) ≥ n²/(4m), while random vertex permutations (Caro–Wei) tighten this to α(G) ≥ Σ 1/(d_v + 1) ≥ n/(d̄ + 1).',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
              <AlterationCaroWeiSvg />
              <Fragment index={1}>
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, minmax(0, 1fr))', gap: '0.75rem' }}>
                  <div className="panel-box" style={{ minWidth: 0, borderColor: 'var(--accent-border)' }}>
                    <div className="panel-box-title">Why Caro–Wei Needs Zero Deletion</div>
                    <p style={{ margin: 0, fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                      Put vertex <MathFormula tex="v" /> into <MathFormula tex="I" /> iff <MathFormula tex="v" /> appears
                      before all <MathFormula tex="\deg(v)" /> of its neighbors in a random permutation{' '}
                      <MathFormula tex="\pi" />. For any edge <MathFormula tex="\{u,v\}" />, one comes first in{' '}
                      <MathFormula tex="\pi" />, so both CANNOT be selected! And by symmetry of the{' '}
                      <MathFormula tex="(\deg(v)+1)!" /> relative orders of <MathFormula tex="N[v]" />,{' '}
                      <MathFormula tex="\mathbb{P}(v \in I) = \frac{1}{\deg(v)+1}" />.
                    </p>
                  </div>
                  <div className="panel-box" style={{ minWidth: 0, borderColor: 'var(--warn-border)' }}>
                    <div className="panel-box-title">Alteration Boosts Ramsey Too!</div>
                    <p style={{ margin: 0, fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                      Sample <MathFormula tex="K_n" /> edges w.p. <MathFormula tex="p" />, count monochromatic{' '}
                      <MathFormula tex="K_k" />’s, delete 1 vertex from each to get <MathFormula tex="K_{n - X}" /> free of
                      monochromatic <MathFormula tex="K_k" />’s! Even better, alteration proves graphs of{' '}
                      <strong>arbitrarily high girth AND chromatic number</strong> exist (Erdős 1959)!
                    </p>
                  </div>
                </div>
              </Fragment>
              <Fragment index={2}>
                <Callout kind="production" title="From Caro–Wei to Distributed MIS (Luby’s Algorithm)">
                  Notice how Caro–Wei’s random permutation directly inspires Luby’s classic{' '}
                  <MathFormula tex="O(\log n)" />-round parallel Maximal Independent Set (MIS) algorithm: each node picks
                  a random priority <MathFormula tex="r_v \in [0,1]" />, joins <MathFormula tex="I" /> if{' '}
                  <MathFormula tex="r_v < \min_{u \in N(v)} r_u" />, deletes <MathFormula tex="I \cup N(I)" />, and
                  repeats!
                </Callout>
              </Fragment>
            </div>
          ),
          notes: (
            <p>
              Both alteration and Caro–Wei also improve <MathFormula tex="R(k,k)" /> slightly over the raw first-moment
              bound, and Caro–Wei gives an effortless 3-line proof of Turán’s Theorem on the very next slide!
            </p>
          ),
          terms: ['Alteration Method', 'Caro–Wei Theorem'],
        },
        {
          id: 'turan-extremal-theorem',
          title: 'Turán’s Extremal Theorem: Maximum Edges Without a K_{r+1} Clique',
          subtitle: 'Proving ex(n, K_{r+1}) = |E(T(n, r))| ≤ (1 − 1/r)·n²/2 via Caro–Wei + Cauchy–Schwarz',
          tag: 'Mechanism · Section 8.1.2',
          fragments: 2,
          takeaway:
            'Any n-vertex graph avoiding a (r+1)-clique has at most (1 − 1/r)·n²/2 edges, uniquely achieved by the balanced complete r-partite Turán graph T(n, r) (for triangles K₃, Mantel’s bound ⌊n²/4⌋).',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
              <Derivation
                title="Probabilistic Proof of Turán’s Theorem via Caro–Wei on the Complement"
                revealAllByDefault={false}
                steps={[
                  {
                    label: '1. Flip to Complement',
                    tex: 'G \\text{ is } K_{r+1}\\text{-free} \\iff \\omega(G) \\le r \\iff \\alpha(\\overline{G}) \\le r',
                    note: 'A clique in G is an independent set in the complement graph Ḡ, where deg_Ḡ(v) = (n − 1) − d_v.',
                  },
                  {
                    label: '2. Apply Caro–Wei to Ḡ',
                    tex: 'r \\ge \\alpha(\\overline{G}) \\ge \\sum_{v \\in V} \\frac{1}{\\deg_{\\overline{G}}(v) + 1} = \\sum_{v \\in V} \\frac{1}{n - d_v}',
                    note: 'Pure probabilistic permutation bound gives a deterministic inequality on degrees d_v!',
                  },
                  {
                    label: '3. Apply Cauchy–Schwarz',
                    tex: '\\left(\\sum_{v \\in V} (n - d_v)\\right)\\left(\\sum_{v \\in V} \\frac{1}{n - d_v}\\right) \\ge n^2 \\implies (n^2 - 2m) \\cdot r \\ge n^2',
                    note: 'Since Σ(n − d_v) = n² − Σ d_v = n² − 2m by the Handshaking Lemma (Chapter 7)!',
                  },
                  {
                    label: '4. Isolate Edge Count m',
                    tex: '2m \\le \\left(1 - \\frac{1}{r}\\right)n^2 \\implies |E(G)| \\le \\left(1 - \\frac{1}{r}\\right)\\frac{n^2}{2}',
                    note: 'Equality holds iff all (n − d_v) are equal and Ḡ is a disjoint union of r cliques ⇒ G = T(n, r)!',
                  },
                ]}
              />
              <Fragment index={1}>
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, minmax(0, 1fr))', gap: '0.75rem' }}>
                  <div className="panel-box" style={{ minWidth: 0, borderColor: 'var(--teal-border)' }}>
                    <div className="panel-box-title">Mantel’s Case (r = 2, Triangle-Free)</div>
                    <p style={{ margin: 0, fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                      No <MathFormula tex="K_3" /> forces <MathFormula tex="|E| \le \lfloor n^2/4 \rfloor" />, uniquely
                      attained by complete bipartite <MathFormula tex="K_{\lfloor n/2 \rfloor, \lceil n/2 \rceil}" />.
                      Adding even <em>one</em> extra edge creates at least <MathFormula tex="\lfloor n/2 \rfloor" />{' '}
                      triangles (Rademacher’s supersaturation!).
                    </p>
                  </div>
                  <div className="panel-box" style={{ minWidth: 0, borderColor: 'var(--purple-border)' }}>
                    <div className="panel-box-title">Bipartite Extremal (K_{'{s,t}'} / Zarankiewicz)</div>
                    <p style={{ margin: 0, fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                      Avoid <MathFormula tex="K_{2,2} = C_4" /> (4-cycles) instead of <MathFormula tex="K_3" />? By
                      Kővári–Sós–Turán (1954), <MathFormula tex="\operatorname{ex}(n, K_{s,t}) = O(n^{2 - 1/s})" />—so{' '}
                      <MathFormula tex="C_4" />-free graphs have at most <MathFormula tex="\sim \frac{1}{2} n^{3/2}" />{' '}
                      edges (critical for low-diameter routing tables!).
                    </p>
                  </div>
                </div>
              </Fragment>
              <Fragment index={2}>
                <Callout kind="invariant" title="Erdős–Stone–Simonovits Generalization">
                  For ANY non-bipartite forbidden subgraph <MathFormula tex="H" /> with chromatic number{' '}
                  <MathFormula tex="\chi(H) = r + 1 \ge 3" />, Turán’s density governs the asymptotic edge limit:{' '}
                  <MathFormula tex="\operatorname{ex}(n, H) = \left(1 - \frac{1}{\chi(H) - 1} + o(1)\right)\frac{n^2}{2}" />!
                </Callout>
              </Fragment>
            </div>
          ),
          notes: (
            <p>
              Think about the beauty of that 4-line proof: a randomized permutation order on <MathFormula tex="\overline{G}" />{' '}
              combined with Cauchy–Schwarz proves Turán’s cornerstone theorem of Extremal Graph Theory without a single
              case split!
            </p>
          ),
          terms: ['Turán’s Theorem', 'Caro–Wei Theorem'],
        },
        {
          id: 'second-moment-chebyshev-thresholds',
          title: 'Second-Moment Method (Chebyshev) & Threshold Functions in G(n, p)',
          subtitle: 'Why E[X] → ∞ is NOT enough to prove P(X > 0) → 1 without controlling Var(X)',
          tag: 'Mechanism · Section 8.1.2',
          fragments: 2,
          takeaway:
            'By Chebyshev’s inequality, P(X = 0) ≤ Var(X) / (E[X])². Showing Var(X) = o((E[X])²) proves X > 0 asymptotically almost surely, pinning sharp subgraph thresholds like p = 1/n for triangles.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
              <StateTrace
                title="First-Moment vs. Second-Moment Regimes for Triangle Count T in G(n, p)"
                columns={['Regime / Metric', 'Value', 'Probabilistic Conclusion']}
                steps={[
                  {
                    label: '1. Pitfall Example',
                    summary: 'E[X] → ∞ does NOT imply P(X > 0) → 1 when variance explodes.',
                    status: 'fault',
                    state: {
                      'Random Variable X': 'X = 0 (w.p. 1 − 1/n), X = n² (w.p. 1/n)',
                      'E[X]': 'n² · (1/n) = n → ∞',
                      'Var(X) / (E[X])²': '≈ n³ / n² = n → ∞ (bound useless)',
                      'True P(X > 0)': '1/n → 0 (X = 0 almost always!)',
                    },
                  },
                  {
                    label: '2. Sub-threshold (p ≪ 1/n)',
                    summary: 'First Moment wins: E[T] = C(n,3) p³ = o(1) ⇒ no triangles a.a.s.',
                    status: 'ok',
                    state: {
                      'Edge prob p': 'p = n^(−1.1) ≪ n⁻¹',
                      'E[T]': '≈ (n p)³ / 6 = n^(−0.3) / 6 → 0',
                      'Markov P(T ≥ 1)': '≤ E[T] → 0',
                      'Conclusion': 'G(n, p) is triangle-free a.a.s.',
                    },
                  },
                  {
                    label: '3. Covariance Check (p ≫ 1/n)',
                    summary: 'Pairwise triangle variance splits into disjoint, 1-vertex, and 2-vertex (shared edge) pairs.',
                    status: 'normal',
                    state: {
                      'E[T]': 'Θ(n³ p³) → ∞',
                      'Shared-edge pairs Δ': 'O(n⁴ p⁵) (4 vertices, 5 edges)',
                      'Var(T)': '≤ E[T] + Δ = O(n³p³ + n⁴p⁵)',
                      'Var(T) / (E[T])²': 'O(1/(n³p³) + 1/(n²p)) → 0 since p ≫ n⁻¹!',
                    },
                  },
                  {
                    label: '4. Second-Moment Win',
                    summary: 'Chebyshev inequality forces P(T = 0) ≤ Var(T) / (E[T])² → 0.',
                    status: 'ok',
                    state: {
                      'Chebyshev Inequality': 'P(|T − E[T]| ≥ E[T]) ≤ Var(T) / (E[T])²',
                      'Sharper Paley–Zygmund': 'P(T > 0) ≥ (E[T])² / E[T²]',
                      'Threshold Function': 'p*(n) = 1 / n  (for K₃)',
                      'Conclusion': 'Triangles exist a.a.s. whenever p ≫ 1/n!',
                    },
                  },
                ]}
              />
              <Fragment index={1}>
                <Callout kind="invariant" title="Bollobás–Thomason Threshold Formula for Any Subgraph H">
                  For any balanced graph <MathFormula tex="H" />, the threshold probability is{' '}
                  <MathFormula tex="p^*(n) = n^{-1 / m(H)}" /> where{' '}
                  <MathFormula tex="m(H) = \max_{H' \subseteq H} \frac{|E(H')|}{|V(H')|}" /> is the maximum subgraph
                  density! For <MathFormula tex="K_3" />, <MathFormula tex="m = 3/3 = 1 \implies p^* = n^{-1}" />; for{' '}
                  <MathFormula tex="K_4" />, <MathFormula tex="m = 6/4 = 3/2 \implies p^* = n^{-2/3}" />.
                </Callout>
              </Fragment>
              <Fragment index={2}>
                <Callout kind="pitfall" title="Watch for Unbalanced Subgraphs (Dense Sub-Core)">
                  If <MathFormula tex="H" /> consists of a <MathFormula tex="K_4" /> with one pendant tail edge (<MathFormula tex="5" />{' '}
                  vertices, <MathFormula tex="7" /> edges), <MathFormula tex="|E|/|V| = 7/5" />, YET the{' '}
                  <MathFormula tex="K_4" /> core has density <MathFormula tex="6/4 = 3/2 > 7/5" />! You cannot build{' '}
                  <MathFormula tex="H" /> until <MathFormula tex="K_4" /> appears at <MathFormula tex="n^{-2/3}" />, which
                  is why <MathFormula tex="\operatorname{Var}(X)" /> is dominated by the densest sub-core!
                </Callout>
              </Fragment>
            </div>
          ),
          notes: (
            <p>
              Always compute <MathFormula tex="\operatorname{Var}(X) / (\mathbb{E}[X])^2" /> (or equivalently{' '}
              <MathFormula tex="\mathbb{E}[X^2] / (\mathbb{E}[X])^2 \to 1" />) before claiming an event happens
              asymptotically almost surely.
            </p>
          ),
          terms: ['Second-Moment Method (Chebyshev)', 'Threshold Function'],
        },
        {
          id: 'check-turan-second-moment',
          title: 'Diagnostic Check: Turán’s Bound & Second-Moment Variance',
          subtitle: 'Predict → Observe → Explain',
          tag: 'Retrieval Check · Section 8.1.2',
          fragments: 0,
          takeaway:
            'Turán’s Theorem limits K_{r+1}-free graphs to (1−1/r)n²/2 edges, and Second-Moment requires Var(X) = o((E[X])²) because heavy-tailed outliers can inflate E[X] while P(X > 0) → 0.',
          visual: (
            <CheckQuestion
              scenario="A network architect claims two things about a 100-node cluster graph G: (1) G has 3,400 undirected links and contains zero K₄ (4-clique) subgraphs; (2) A random subgraph H has E[# cliques] = n → ∞, therefore P(# cliques > 0) → 1."
              prompt="Which diagnosis of Claims (1) and (2) is mathematically correct?"
              options={[
                {
                  id: 'a',
                  label: 'Both claims are valid: Turán allows up to 3,750 edges for K₄-free graphs, and E[X] → ∞ implies P(X > 0) → 1',
                  detail: 'For K₄-free (r = 3), Turán gives (1 − 1/3)·100²/2 = 3,333.33, NOT 3,750 (which is r = 4, K₅-free)!',
                },
                {
                  id: 'b',
                  label: 'Claim (1) is impossible by Turán’s Theorem (ex(100, K₄) = 3,333 < 3,400), and Claim (2) is false unless Var(X) = o((E[X])²)',
                  detail: 'Balanced 3-partite T(100, 3) has parts 34, 33, 33 and 34·33 + 34·33 + 33·33 = 3,333 edges (exact floor of (2/3)·5000). Claim (2) needs Chebyshev variance control!',
                },
                {
                  id: 'c',
                  label: 'Claim (1) is possible via Caro–Wei, while Claim (2) fails only when E[X] is non-integer',
                  detail: '3,400 > 3,333 strictly forces at least one K₄ by Turán’s Theorem.',
                },
                {
                  id: 'd',
                  label: 'Claim (1) requires Mantel’s bound ⌊100²/4⌋ = 2,500, and Claim (2) holds by Markov’s inequality',
                  detail: '2,500 is for K₃-free (r = 2), whereas K₄-free uses r = 3 (3,333). Markov upper-bounds P(X ≥ 1), it never lower-bounds it!',
                },
              ]}
              correctId="b"
              explanation="For K₄-free (r + 1 = 4 ⇒ r = 3), Turán’s graph T(100, 3) splits 100 nodes into parts of sizes 34, 33, 33, giving 34×33 + 34×33 + 33×33 = 3,333 edges (slightly below (1 − 1/3)·100²/2 = 3,333.33). Any 3,400-edge graph MUST contain a K₄! Meanwhile, E[X] → ∞ never guarantees P(X > 0) → 1 without Second-Moment control Var(X) = o((E[X])²)."
            />
          ),
          notes: (
            <p>
              Notice how exact integer Turán calculation works: split <MathFormula tex="n" /> as evenly as possible into{' '}
              <MathFormula tex="r" /> parts and subtract internal missing edges, or sum pairwise part products!
            </p>
          ),
        },
      ],
    },
    {
      id: 'lll-and-derandomization',
      number: '8.1.3',
      title: 'Lovász Local Lemma (LLL) & Derandomization via Conditional Expectations',
      depth: 'internals',
      summary:
        'Bypass global Union Bound collapse using Symmetric/Asymmetric Lovász Local Lemma over sparse dependency graphs Γ, then convert non-constructive expectation proofs into deterministic O(V + E) algorithms via Conditional Expectations.',
      prerequisites: [
        'Section 8.1.1 (Probabilistic Method & Max-Cut)',
        'Section 8.1.2 (First/Second Moment Inequalities)',
      ],
      terms: [
        'Lovász Local Lemma (LLL)',
        'Dependency Graph',
        'Method of Conditional Expectations',
        'Derandomization',
      ],
      slides: [
        {
          id: 'lovasz-local-lemma-sym-asym',
          title: 'Lovász Local Lemma (1975): Decoupling Local Dependencies From Global Size m',
          subtitle: 'When m·p ≫ 1 breaks the Union Bound, bounded neighborhood degree d keeps P(⋂ ¬Aᵢ) strictly positive',
          tag: 'Internals · Section 8.1.3',
          fragments: 2,
          takeaway:
            'If each bad event Aᵢ has P(Aᵢ) ≤ p and is mutually independent of all but at most d other events, e·p·(d + 1) ≤ 1 guarantees P(⋂ ¬Aᵢ) > 0 regardless of total event count m.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
              <DependencyGraphLllSvg />
              <Fragment index={1}>
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, minmax(0, 1fr))', gap: '0.75rem' }}>
                  <div className="panel-box" style={{ minWidth: 0, borderColor: 'var(--accent-border)' }}>
                    <div className="panel-box-title">Symmetric vs. Asymmetric LLL</div>
                    <p style={{ margin: 0, fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                      • <strong>Symmetric LLL:</strong> <MathFormula tex="e \cdot p \cdot (d + 1) \le 1" /> (tightened to{' '}
                      <MathFormula tex="4 p d \le 1" /> by Shearer when <MathFormula tex="d \ge 1" />).
                      <br />• <strong>Asymmetric LLL:</strong> Find weights{' '}
                      <MathFormula tex="x_i \in [0, 1)" /> with{' '}
                      <MathFormula tex="\mathbb{P}(A_i) \le x_i \prod_{j \in \Gamma(i)} (1 - x_j)" />, proving{' '}
                      <MathFormula tex="\mathbb{P}(\bigcap \overline{A_i}) \ge \prod_{i=1}^m (1 - x_i) > 0" />!
                    </p>
                  </div>
                  <div className="panel-box" style={{ minWidth: 0, borderColor: 'var(--ok-border)' }}>
                    <div className="panel-box-title">Canonical k-SAT Neighborhood Bound</div>
                    <p style={{ margin: 0, fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                      In <MathFormula tex="k" />-SAT where every clause shares variables with at most{' '}
                      <MathFormula tex="d \le \frac{2^k}{e} - 1" /> other clauses, <MathFormula tex="p = 2^{-k}" /> gives{' '}
                      <MathFormula tex="e \cdot 2^{-k} (d + 1) \le 1" />! So even a million-clause{' '}
                      <MathFormula tex="k" />-SAT formula is <strong>100% guaranteed satisfiable</strong>!
                    </p>
                  </div>
                </div>
              </Fragment>
              <Fragment index={2}>
                <Callout kind="pitfall" title="Mutual Independence ≠ Pairwise Independence!">
                  LLL requires that <MathFormula tex="A_i" /> be <strong>mutually independent</strong> of the entire
                  non-neighbor set <MathFormula tex="\{A_j : j \notin \Gamma(i) \cup \{i\}\}" />—pairwise independence
                  is NOT sufficient! In the <em>Variable Model</em> (e.g., SAT, graph coloring), defining an edge{' '}
                  <MathFormula tex="(i,j) \in \Gamma" /> whenever <MathFormula tex="\operatorname{vbl}(A_i) \cap \operatorname{vbl}(A_j) \neq \emptyset" />{' '}
                  automatically guarantees full mutual independence outside <MathFormula tex="\Gamma(i)" />!
                </Callout>
              </Fragment>
            </div>
          ),
          notes: (
            <p>
              Notice how tiny <MathFormula tex="\mathbb{P}(\bigcap \overline{A_i}) \ge (1 - \frac{1}{d+1})^m \approx e^{-m/(d+1)}" />{' '}
              is: exponentially small in <MathFormula tex="m" />, which is why sampling blindly fails—and why Section
              8.2.1’s Moser–Tardos resampling theorem is revolutionary!
            </p>
          ),
          terms: ['Lovász Local Lemma (LLL)', 'Dependency Graph'],
          references: [
            {
              label: 'Problems and Results on 3-Chromatic Hypergraphs and Some Related Questions',
              authors: 'Erdős, P. & Lovász, L.',
              venue: 'Colloq. Math. Soc. János Bolyai 10',
              year: 1975,
            },
          ],
        },
        {
          id: 'derandomization-conditional-expectations',
          title: 'Derandomization: Method of Conditional Expectations vs. Non-Constructive Cliffs',
          subtitle: 'Converting randomized expectation proofs into deterministic greedy algorithms—and knowing when it fails',
          tag: 'Internals · Section 8.1.3',
          fragments: 2,
          takeaway:
            'By fixing random choices x₁, …, xₙ sequentially to maximize E[f | x₁…xᵢ], conditional expectation never decreases below E[f], derandomizing Max-Cut in O(V+E) time—yet fails when conditional expectations are #P-hard (like Ramsey cliques).',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
              <CodeWalkthrough
                title="Deterministic Max-Cut ≥ m/2 via Conditional Expectations"
                filename="derandomized_max_cut.py"
                language="python"
                code={`def deterministic_max_cut(adj: list[list[int]]) -> tuple[set[int], set[int], int]:
    L, R = set(), set()
    cut_edges = 0
    for u in range(len(adj)):
        # Only neighbors v < u are already fixed; unplaced neighbors contribute 1/2 either way!
        gain_L = sum(1 for v in adj[u] if v < u and v in R)
        gain_R = sum(1 for v in adj[u] if v < u and v in L)
        if gain_L >= gain_R:
            L.add(u)
            cut_edges += gain_L
        else:
            R.add(u)
            cut_edges += gain_R
    return L, R, cut_edges`}
                steps={[
                  {
                    title: '1. Invariant at Step u',
                    lines: [1, 2, 3],
                    explanation:
                      'Maintain E[Cut | choices for 0..u−1] ≥ m/2. Initially zero vertices are placed, so E[Cut] = m/2.',
                    tag: 'Invariant',
                  },
                  {
                    title: '2. Compute Conditional Gain',
                    lines: [5, 6, 7],
                    explanation:
                      'For unplaced neighbors v > u, coin flip gives E[X_{u,v}] = 1/2 regardless of whether u joins L or R! So maximizing E[Cut | u ∈ L] vs E[Cut | u ∈ R] reduces purely to counting already-placed opposite neighbors.',
                    tag: 'Exact E[·|·]',
                  },
                  {
                    title: '3. Greedy Choice Preserves Lower Bound',
                    lines: [8, 9, 10, 11, 12, 13, 14],
                    explanation:
                      'Because E[Cut | prefix] = ½ E[Cut | prefix, u∈L] + ½ E[Cut | prefix, u∈R], the larger branch is ALWAYS ≥ the previous conditional expectation! Total runtime: O(|V| + |E|).',
                    tag: 'O(V + E)',
                  },
                ]}
              />
              <Fragment index={1}>
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, minmax(0, 1fr))', gap: '0.75rem' }}>
                  <div className="panel-box" style={{ minWidth: 0, borderColor: 'var(--ok-border)' }}>
                    <div className="panel-box-title">Where Derandomization Succeeds</div>
                    <p style={{ margin: 0, fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                      Works whenever <MathFormula tex="\mathbb{E}[f \mid x_1\dots x_i]" /> (or a clean{' '}
                      <strong>pessimistic estimator</strong> <MathFormula tex="\Phi \ge \mathbb{P}(\text{Bad} \mid x_1\dots x_i)" />)
                      is polynomial-time computable: Max-Cut, Max-k-SAT (<MathFormula tex="1 - 2^{-k}" />), and
                      Raghavan–Thompson randomized rounding for integer multi-commodity routing!
                    </p>
                  </div>
                  <div className="panel-box" style={{ minWidth: 0, borderColor: 'var(--danger-border)' }}>
                    <div className="panel-box-title">Where It Hits an Algorithmic Cliff</div>
                    <p style={{ margin: 0, fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                      Why can’t we derandomize Erdős’s <MathFormula tex="R(k,k) > 2^{k/2}" />? Because summing{' '}
                      <MathFormula tex="\mathbb{P}(S \text{ monochromatic} \mid \text{edges}_{1..i})" /> over all{' '}
                      <MathFormula tex="\binom{n}{k}" /> subsets takes <MathFormula tex="n^{\Theta(k)}" /> time—not{' '}
                      <MathFormula tex="\operatorname{poly}(n)" />! And in LLL, conditional probabilities are{' '}
                      <code>#P</code>-hard (needing Moser–Tardos resampling or Beck/Chandrasekaran–Goyal–Haeupler!).
                    </p>
                  </div>
                </div>
              </Fragment>
              <Fragment index={2}>
                <Callout kind="invariant" title="Pairwise Independence Derandomization (O(n²) → O(n) Sample Space)">
                  Because Max-Cut only needs <em>pairwise</em> independence of vertex coin flips, we don’t even need{' '}
                  <MathFormula tex="n" /> random bits! Sampling <MathFormula tex="(a, b) \in \mathbb{F}_2^k \times \mathbb{F}_2^k" />{' '}
                  and setting <MathFormula tex="\text{side}(v) = \langle a, v \rangle \oplus b" /> cuts the sample space
                  from <MathFormula tex="2^n" /> to <MathFormula tex="O(n^2)" />—allowing brute-force deterministic scan!
                </Callout>
              </Fragment>
            </div>
          ),
          notes: (
            <p>
              This contrast—non-constructive proof vs. conditional expectation vs. small-bias/pairwise sample spaces—is a
              core Staff algorithmic skill for turning randomized guarantees into deterministic production code.
            </p>
          ),
          terms: ['Method of Conditional Expectations', 'Derandomization'],
        },
        {
          id: 'check-lll-derandomization',
          title: 'Diagnostic Check: Lovász Local Lemma vs. Union Bound',
          subtitle: 'Predict → Observe → Explain',
          tag: 'Retrieval Check · Section 8.1.3',
          fragments: 0,
          takeaway:
            'Symmetric LLL depends only on single-event failure probability p and local dependency degree d via e·p·(d+1) ≤ 1, completely independent of total system size m.',
          visual: (
            <CheckQuestion
              scenario="A distributed hash-ring protocol enforces m = 50,000 local placement constraints over a large cluster. Each constraint fails under a random assignment with probability p = 1/64, and each constraint shares nodes with at most d = 19 other constraints."
              prompt="Which conclusion holds for finding a globally valid placement?"
              options={[
                {
                  id: 'a',
                  label: 'Neither Union Bound nor LLL applies because m·p = 50,000 / 64 = 781.25 ≫ 1',
                  detail: 'Union Bound fails when m·p ≥ 1, but LLL ignores m completely and checks e·p·(d + 1) ≤ 1!',
                },
                {
                  id: 'b',
                  label: 'LLL guarantees existence only if all 50,000 constraints are pairwise disjoint (d = 0)',
                  detail: 'LLL explicitly handles overlaps up to degree d as long as e·p·(d + 1) ≤ 1.',
                },
                {
                  id: 'c',
                  label: 'Symmetric LLL guarantees a valid global placement because e · (1/64) · (19 + 1) ≈ 0.849 ≤ 1, independent of m = 50,000',
                  detail: 'Since each event is mutually independent of all constraints not sharing nodes (|Γ(i)| ≤ 19), e·p·(d+1) = 20e/64 ≈ 0.849 ≤ 1 proves P(⋂ ¬Aᵢ) > 0!',
                },
                {
                  id: 'd',
                  label: 'A single uniform random sample succeeds with probability at least 1 − 0.849 = 15.1%',
                  detail: 'Careful! LLL guarantees P > 0 (roughly ≥ (1 − 1/20)^{50000}), NOT 15.1%! To actually construct it fast, we run Moser–Tardos resampling!',
                },
              ]}
              correctId="c"
              explanation="Union Bound fails badly (50,000 / 64 = 781.25 ≫ 1), yet Symmetric LLL checks only the local neighborhood: e · p · (d + 1) = e · (1/64) · 20 ≈ 0.849 ≤ 1! That proves a valid global placement exists—and remember option (d)’s trap: naive random sampling succeeds with exponentially tiny probability ~(19/20)^50000, so in practice we run Moser–Tardos local resampling (Section 8.2.1)."
            />
          ),
          notes: (
            <p>
              Look closely at distractor (d): students often confuse <MathFormula tex="1 - e p (d+1)" /> with the global
              success probability. The global probability is still tiny—which motivates the algorithmic breakthrough of
              Section 8.2.1!
            </p>
          ),
        },
      ],
    },
  ],
};
