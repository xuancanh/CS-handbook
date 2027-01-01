import type { Topic } from '@/types/content';
import { Callout } from '@/components/Callout';
import { CheckQuestion, Derivation, Fragment, MathFormula, StateTrace, CodeWalkthrough } from '@/primitives';

function BayesNetFactorizationSvg() {
  return (
    <svg
      viewBox="0 0 800 285"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 800, margin: '0 auto' }}
      role="img"
      aria-label="Comparison of an exponential 31-parameter full joint table against a 10-parameter 5-node Bayesian Network DAG"
    >
      <defs>
        <marker id="bn9Arrow" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--accent)" />
        </marker>
      </defs>

      {/* Left panel: Full Joint */}
      <rect x="14" y="14" width="260" height="256" rx="10" fill="var(--danger-soft)" stroke="var(--danger-border)" strokeWidth="1.6" />
      <text x="144" y="38" textAnchor="middle" fontSize="12" fontWeight="700" fill="var(--danger)">
        Naive Full Joint Table
      </text>
      <text x="144" y="56" textAnchor="middle" fontSize="10" fill="var(--text-secondary)">
        P(C, S, R, W, L) stored flatly
      </text>
      <rect x="30" y="72" width="228" height="128" rx="7" fill="var(--bg-elevated)" stroke="var(--danger-border)" />
      <text x="144" y="96" textAnchor="middle" fontSize="10.5" fontFamily="var(--font-mono)" fill="var(--text)">
        (F,F,F,F,F) → 0.1624
      </text>
      <text x="144" y="116" textAnchor="middle" fontSize="10.5" fontFamily="var(--font-mono)" fill="var(--text)">
        (F,F,F,F,T) → 0.0085
      </text>
      <text x="144" y="138" textAnchor="middle" fontSize="10.5" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        ... 32 total rows ...
      </text>
      <text x="144" y="160" textAnchor="middle" fontSize="10.5" fontFamily="var(--font-mono)" fill="var(--text)">
        (T,T,T,T,T) → 0.0317
      </text>
      <text x="144" y="185" textAnchor="middle" fontSize="10" fontWeight="700" fill="var(--danger)">
        2⁵ − 1 = 31 free numbers
      </text>
      <text x="144" y="226" textAnchor="middle" fontSize="10" fill="var(--text-secondary)">
        At n = 50 variables:
      </text>
      <text x="144" y="244" textAnchor="middle" fontSize="10.5" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--danger)">
        2⁵⁰ ≈ 1.12 × 10¹⁵ rows (OOM!)
      </text>

      {/* Right panel: Factored DAG */}
      <rect x="292" y="14" width="494" height="256" rx="10" fill="var(--ok-soft)" stroke="var(--ok-border)" strokeWidth="1.6" />
      <text x="539" y="38" textAnchor="middle" fontSize="12" fontWeight="700" fill="var(--ok)">
        Factored Bayesian Network DAG (10 Free Parameters)
      </text>

      {/* Nodes */}
      <rect x="469" y="54" width="140" height="36" rx="8" fill="var(--bg-elevated)" stroke="var(--accent)" strokeWidth="1.6" />
      <text x="539" y="71" textAnchor="middle" fontSize="11" fontWeight="700" fill="var(--text)">Cloudy (C)</text>
      <text x="539" y="84" textAnchor="middle" fontSize="9.2" fontFamily="var(--font-mono)" fill="var(--accent)">P(C) · 1 param</text>

      <rect x="318" y="118" width="160" height="38" rx="8" fill="var(--bg-elevated)" stroke="var(--accent)" strokeWidth="1.6" />
      <text x="398" y="136" textAnchor="middle" fontSize="11" fontWeight="700" fill="var(--text)">Sprinkler (S)</text>
      <text x="398" y="149" textAnchor="middle" fontSize="9.2" fontFamily="var(--font-mono)" fill="var(--accent)">P(S | C) · 2 params</text>

      <rect x="600" y="118" width="160" height="38" rx="8" fill="var(--bg-elevated)" stroke="var(--accent)" strokeWidth="1.6" />
      <text x="680" y="136" textAnchor="middle" fontSize="11" fontWeight="700" fill="var(--text)">Rain (R)</text>
      <text x="680" y="149" textAnchor="middle" fontSize="9.2" fontFamily="var(--font-mono)" fill="var(--accent)">P(R | C) · 2 params</text>

      <rect x="454" y="176" width="170" height="38" rx="8" fill="var(--bg-elevated)" stroke="var(--purple)" strokeWidth="1.6" />
      <text x="539" y="194" textAnchor="middle" fontSize="11" fontWeight="700" fill="var(--text)">WetGrass (W)</text>
      <text x="539" y="207" textAnchor="middle" fontSize="9.2" fontFamily="var(--font-mono)" fill="var(--purple)">P(W | S, R) · 4 params</text>

      <rect x="454" y="226" width="170" height="34" rx="8" fill="var(--bg-elevated)" stroke="var(--teal)" strokeWidth="1.6" />
      <text x="539" y="242" textAnchor="middle" fontSize="10.5" fontWeight="700" fill="var(--text)">Slippery (L)</text>
      <text x="539" y="254" textAnchor="middle" fontSize="9" fontFamily="var(--font-mono)" fill="var(--teal)">P(L | W) · 1 param</text>

      {/* Arrows */}
      <line x1="490" y1="90" x2="420" y2="116" stroke="var(--accent)" strokeWidth="1.8" markerEnd="url(#bn9Arrow)" />
      <line x1="588" y1="90" x2="658" y2="116" stroke="var(--accent)" strokeWidth="1.8" markerEnd="url(#bn9Arrow)" />
      <line x1="420" y1="156" x2="480" y2="175" stroke="var(--accent)" strokeWidth="1.8" markerEnd="url(#bn9Arrow)" />
      <line x1="658" y1="156" x2="598" y2="175" stroke="var(--accent)" strokeWidth="1.8" markerEnd="url(#bn9Arrow)" />
      <line x1="539" y1="214" x2="539" y2="225" stroke="var(--accent)" strokeWidth="1.8" markerEnd="url(#bn9Arrow)" />
    </svg>
  );
}

function DsepMotifsSvg() {
  return (
    <svg
      viewBox="0 0 800 240"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 800, margin: '0 auto' }}
      role="img"
      aria-label="Three d-separation structural triples: Chain, Fork, and Collider with open vs blocked states"
    >
      <defs>
        <marker id="dsArrow" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--text-secondary)" />
        </marker>
      </defs>

      {/* Motif 1: Chain */}
      <rect x="14" y="14" width="246" height="212" rx="10" fill="var(--bg-subtle)" stroke="var(--accent-border)" strokeWidth="1.5" />
      <text x="137" y="38" textAnchor="middle" fontSize="12" fontWeight="700" fill="var(--accent)">
        1. Causal Chain (C → R → W)
      </text>
      <circle cx="54" cy="88" r="20" fill="var(--bg-elevated)" stroke="var(--border-strong)" strokeWidth="1.6" />
      <text x="54" y="92" textAnchor="middle" fontSize="12" fontWeight="700" fill="var(--text)">A</text>
      <circle cx="137" cy="88" r="20" fill="var(--accent-soft)" stroke="var(--accent)" strokeWidth="2" />
      <text x="137" y="92" textAnchor="middle" fontSize="12" fontWeight="700" fill="var(--accent)">B</text>
      <circle cx="220" cy="88" r="20" fill="var(--bg-elevated)" stroke="var(--border-strong)" strokeWidth="1.6" />
      <text x="220" y="92" textAnchor="middle" fontSize="12" fontWeight="700" fill="var(--text)">C</text>
      <line x1="74" y1="88" x2="115" y2="88" stroke="var(--text-secondary)" strokeWidth="1.8" markerEnd="url(#dsArrow)" />
      <line x1="157" y1="88" x2="198" y2="88" stroke="var(--text-secondary)" strokeWidth="1.8" markerEnd="url(#dsArrow)" />

      <rect x="28" y="124" width="218" height="38" rx="6" fill="var(--warn-soft)" stroke="var(--warn-border)" />
      <text x="137" y="141" textAnchor="middle" fontSize="10" fontWeight="700" fill="var(--warn)">B unobserved → OPEN</text>
      <text x="137" y="155" textAnchor="middle" fontSize="9.5" fill="var(--text-secondary)">Cause flows A to C</text>

      <rect x="28" y="170" width="218" height="42" rx="6" fill="var(--ok-soft)" stroke="var(--ok-border)" />
      <text x="137" y="187" textAnchor="middle" fontSize="10" fontWeight="700" fill="var(--ok)">B observed → BLOCKED</text>
      <text x="137" y="202" textAnchor="middle" fontSize="9.5" fill="var(--text-secondary)">A ⊥ C | B (Markov property)</text>

      {/* Motif 2: Fork */}
      <rect x="277" y="14" width="246" height="212" rx="10" fill="var(--bg-subtle)" stroke="var(--purple-border)" strokeWidth="1.5" />
      <text x="400" y="38" textAnchor="middle" fontSize="12" fontWeight="700" fill="var(--purple)">
        2. Common Cause Fork (S ← C → R)
      </text>
      <circle cx="317" cy="96" r="20" fill="var(--bg-elevated)" stroke="var(--border-strong)" strokeWidth="1.6" />
      <text x="317" y="100" textAnchor="middle" fontSize="12" fontWeight="700" fill="var(--text)">A</text>
      <circle cx="400" cy="70" r="20" fill="var(--purple-soft)" stroke="var(--purple)" strokeWidth="2" />
      <text x="400" y="74" textAnchor="middle" fontSize="12" fontWeight="700" fill="var(--purple)">B</text>
      <circle cx="483" cy="96" r="20" fill="var(--bg-elevated)" stroke="var(--border-strong)" strokeWidth="1.6" />
      <text x="483" y="100" textAnchor="middle" fontSize="12" fontWeight="700" fill="var(--text)">C</text>
      <line x1="381" y1="76" x2="338" y2="90" stroke="var(--text-secondary)" strokeWidth="1.8" markerEnd="url(#dsArrow)" />
      <line x1="419" y1="76" x2="462" y2="90" stroke="var(--text-secondary)" strokeWidth="1.8" markerEnd="url(#dsArrow)" />

      <rect x="291" y="124" width="218" height="38" rx="6" fill="var(--warn-soft)" stroke="var(--warn-border)" />
      <text x="400" y="141" textAnchor="middle" fontSize="10" fontWeight="700" fill="var(--warn)">B unobserved → OPEN</text>
      <text x="400" y="155" textAnchor="middle" fontSize="9.5" fill="var(--text-secondary)">Confounder B correlates A &amp; C</text>

      <rect x="291" y="170" width="218" height="42" rx="6" fill="var(--ok-soft)" stroke="var(--ok-border)" />
      <text x="400" y="187" textAnchor="middle" fontSize="10" fontWeight="700" fill="var(--ok)">B observed → BLOCKED</text>
      <text x="400" y="202" textAnchor="middle" fontSize="9.5" fill="var(--text-secondary)">A ⊥ C | B (confounder fixed)</text>

      {/* Motif 3: Collider */}
      <rect x="540" y="14" width="246" height="212" rx="10" fill="var(--bg-subtle)" stroke="var(--teal-border)" strokeWidth="1.5" />
      <text x="663" y="38" textAnchor="middle" fontSize="12" fontWeight="700" fill="var(--teal)">
        3. Collider / V-Structure (S → W ← R)
      </text>
      <circle cx="580" cy="70" r="20" fill="var(--bg-elevated)" stroke="var(--border-strong)" strokeWidth="1.6" />
      <text x="580" y="74" textAnchor="middle" fontSize="12" fontWeight="700" fill="var(--text)">A</text>
      <circle cx="663" cy="96" r="20" fill="var(--teal-soft)" stroke="var(--teal)" strokeWidth="2" />
      <text x="663" y="100" textAnchor="middle" fontSize="12" fontWeight="700" fill="var(--teal)">B</text>
      <circle cx="746" cy="70" r="20" fill="var(--bg-elevated)" stroke="var(--border-strong)" strokeWidth="1.6" />
      <text x="746" y="74" textAnchor="middle" fontSize="12" fontWeight="700" fill="var(--text)">C</text>
      <line x1="599" y1="76" x2="642" y2="90" stroke="var(--text-secondary)" strokeWidth="1.8" markerEnd="url(#dsArrow)" />
      <line x1="727" y1="76" x2="684" y2="90" stroke="var(--text-secondary)" strokeWidth="1.8" markerEnd="url(#dsArrow)" />

      <rect x="554" y="124" width="218" height="38" rx="6" fill="var(--ok-soft)" stroke="var(--ok-border)" />
      <text x="663" y="141" textAnchor="middle" fontSize="10" fontWeight="700" fill="var(--ok)">B &amp; desc. unobs → BLOCKED</text>
      <text x="663" y="155" textAnchor="middle" fontSize="9.5" fill="var(--text-secondary)">Independent causes (A ⊥ C)</text>

      <rect x="554" y="170" width="218" height="42" rx="6" fill="var(--danger-soft)" stroke="var(--danger-border)" />
      <text x="663" y="187" textAnchor="middle" fontSize="10" fontWeight="700" fill="var(--danger)">B or desc. observed → OPEN!</text>
      <text x="663" y="202" textAnchor="middle" fontSize="9.5" fill="var(--text-secondary)">Explaining-away links A &amp; C</text>
    </svg>
  );
}

const BAYES_BALL_CODE = `def is_d_separated(parents, children, src, dst, observed):
    # Ancestors of any observed node can unblock colliders
    has_obs_desc = set(observed)
    queue = list(observed)
    while queue:
        cur = queue.pop()
        for p in parents[cur]:
            if p not in has_obs_desc:
                has_obs_desc.add(p)
                queue.append(p)

    # State: (node, entered_from_child_bool)
    visited = set()
    work = [(src, True), (src, False)]
    while work:
        node, from_child = work.pop()
        if node == dst:
            return False  # Active trail reached dst!
        if (node, from_child) in visited:
            continue
        visited.add((node, from_child))

        if from_child and node not in observed:
            # Up through fork/chain to parents, or bounce down to children
            for p in parents[node]:
                work.append((p, True))
            for c in children[node]:
                work.append((c, False))
        elif not from_child:
            # Entered from a parent: chain continues if unobserved
            if node not in observed:
                for c in children[node]:
                    work.append((c, False))
            # Collider opens if node or any descendant is observed
            if node in has_obs_desc:
                for p in parents[node]:
                    work.append((p, True))
    return True`;

export const bayesNetsAndDsepTopic: Topic = {
  id: 'bayes-nets-and-dsep',
  number: '9.1',
  title: 'Bayesian Networks & d-Separation',
  summary:
    'Turn conditional probability and conditional independence into a compact directed acyclic graph (DAG) factorization, and trace chains, forks, and explaining-away colliders with d-separation.',
  status: 'ready',
  sections: [
    {
      id: 'probability-and-dag-factorization',
      number: '9.1.1',
      title: 'Conditional Probability Basics & DAG Factorization',
      depth: 'concept',
      summary:
        'Why flat joint probability tables explode exponentially, and how a Bayesian Network factors P(X₁,...,Xₙ) into local parent-conditioned tables.',
      prerequisites: ['Basic discrete probability (sums to 1, Bayes rule)'],
      terms: ['joint distribution', 'marginalization', 'conditional independence', 'DAG', 'CPT', 'Markov blanket'],
      slides: [
        {
          id: 'bn-motivation-vocab',
          title: 'Why Flat Probability Tables Explode (And How Graphs Rescue Us)',
          subtitle: 'Storing every world state explicitly costs 2ⁿ floats; conditional independence shrinks it to linear size.',
          tag: 'Motivation & Primer',
          fragments: 2,
          takeaway: 'A Bayesian Network replaces an exponential 2ⁿ joint table with a sparse Directed Acyclic Graph (DAG) storing only local P(Node | Parents(Node)) tables.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.7rem' }}>
              <div
                className="panel-box"
                style={{
                  borderLeft: '3px solid var(--danger)',
                  padding: '0.6rem 0.85rem',
                  fontSize: '0.84rem',
                  color: 'var(--text-secondary)',
                }}
              >
                <strong style={{ color: 'var(--danger)' }}>The Motivating Crisis:</strong> Imagine building a
                diagnostic AI for <strong>50 boolean symptoms and lab tests</strong>. A flat table listing every
                possible combination requires <MathFormula tex="2^{50} \approx 1.12 \times 10^{15}" /> probabilities —
                roughly <strong>9 petabytes</strong> of RAM, impossible to store and impossible to estimate from data!
              </div>

              <div className="lab-grid-2">
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box" style={{ height: '100%' }}>
                    <div className="panel-box-title">Core Probability Vocabulary</div>
                    <ul style={{ margin: 0, paddingLeft: '1.15rem', fontSize: '0.82rem', color: 'var(--text-secondary)', lineHeight: 1.55 }}>
                      <li>
                        <strong>Joint Distribution <MathFormula tex="P(X_1, \dots, X_n)" />:</strong> Probability of every full assignment to all variables simultaneously.
                      </li>
                      <li>
                        <strong>Marginalization:</strong> Summing out hidden variables, e.g.{' '}
                        <MathFormula tex="P(A) = \sum_b P(A, B=b)" />.
                      </li>
                      <li>
                        <strong>Chain Rule (Exact):</strong>{' '}
                        <MathFormula tex="P(X_1,\dots,X_n) = \prod_{i=1}^n P(X_i \mid X_1,\dots,X_{i-1})" />.
                      </li>
                      <li>
                        <strong>Bayes’ Rule:</strong>{' '}
                        <MathFormula tex="P(H \mid E) = \frac{P(E \mid H)P(H)}{P(E)}" /> (updates belief in hypothesis <MathFormula tex="H" /> after observing evidence <MathFormula tex="E" />).
                      </li>
                    </ul>
                  </div>
                </Fragment>

                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box" style={{ height: '100%', borderTop: '3px solid var(--ok)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--ok)' }}>
                      Bayesian Network Vocabulary
                    </div>
                    <ul style={{ margin: 0, paddingLeft: '1.15rem', fontSize: '0.82rem', color: 'var(--text-secondary)', lineHeight: 1.55 }}>
                      <li>
                        <strong>Conditional Independence (<MathFormula tex="X \perp Y \mid Z" />):</strong> Once you know <MathFormula tex="Z" />, learning <MathFormula tex="Y" /> gives zero new information about <MathFormula tex="X" />: <MathFormula tex="P(X \mid Y, Z) = P(X \mid Z)" />.
                      </li>
                      <li>
                        <strong>DAG (Directed Acyclic Graph):</strong> Nodes = random variables; directed edges <MathFormula tex="U \to V" /> encode direct probabilistic influence with no cycles.
                      </li>
                      <li>
                        <strong>CPT (Conditional Probability Table):</strong> The small local table stored at node <MathFormula tex="X_i" /> giving <MathFormula tex="P(X_i \mid \text{Parents}(X_i))" />.
                      </li>
                    </ul>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          terms: ['joint distribution', 'marginalization', 'conditional independence', 'DAG', 'CPT'],
          notes: (
            <>
              <p>
                Every probabilistic AI agent faces the same fundamental problem: the real world has dozens or
                thousands of uncertain variables, and we need to compute beliefs like{' '}
                <em>“Given that the grass is wet and the sidewalk is slippery, what is the probability it rained?”</em>
              </p>
              <p>
                By the universal Chain Rule of probability, any joint distribution factors into a product of
                conditionals where each variable depends on <em>all</em> preceding variables. That still leaves the
                last variable with <MathFormula tex="2^{n-1}" /> entries!
              </p>
              <p>
                A <strong>Bayesian Network</strong> exploits a crucial structural fact: most variables only depend
                directly on a tiny set of local causes called their <strong>Parents</strong>. Once you condition on
                those parents, all older ancestors become conditionally independent.
              </p>
            </>
          ),
        },
        {
          id: 'bn-factorization-diagram',
          title: 'Factoring a Joint Distribution Over a 5-Node DAG',
          subtitle: 'Each node only stores a tiny CPT conditioned on its immediate parents — shrinking 31 numbers to 10.',
          tag: 'Visual Model',
          takeaway: 'With at most k parents per node, a Bayesian Network over n boolean variables needs at most O(n · 2^k) parameters instead of O(2^n).',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.6rem' }}>
              <BayesNetFactorizationSvg />
              <div
                className="panel-box"
                style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', padding: '0.55rem 0.9rem' }}
              >
                <MathFormula
                  tex="P(X_1, \dots, X_n) = \prod_{i=1}^{n} P\big(X_i \mid \mathrm{Parents}(X_i)\big)"
                  display
                />
              </div>
            </div>
          ),
          terms: ['factorization', 'Parents(Xi)', 'local Markov property'],
          notes: (
            <>
              <p>
                Look closely at the 5-node Lawn network on the right side of the diagram:
              </p>
              <ol>
                <li>
                  <strong>Cloudy (<MathFormula tex="C" />)</strong> has no parents, so its CPT has just{' '}
                  <strong>1</strong> free number: <MathFormula tex="P(C=T) = 0.50" /> (since{' '}
                  <MathFormula tex="P(C=F) = 1 - P(C=T)" />).
                </li>
                <li>
                  <strong>Sprinkler (<MathFormula tex="S" />)</strong> and <strong>Rain (<MathFormula tex="R" />)</strong>{' '}
                  each have 1 parent (<MathFormula tex="C" />), so each stores <strong>2</strong> numbers (one for{' '}
                  <MathFormula tex="C=T" />, one for <MathFormula tex="C=F" />).
                </li>
                <li>
                  <strong>WetGrass (<MathFormula tex="W" />)</strong> has 2 parents (<MathFormula tex="S, R" />), so
                  its CPT has <MathFormula tex="2^2 = 4" /> rows. <strong>Slippery (<MathFormula tex="L" />)</strong>{' '}
                  has 1 parent (<MathFormula tex="W" />), adding 2 numbers? Wait: <MathFormula tex="P(L=T \mid W=T)" />{' '}
                  and <MathFormula tex="P(L=T \mid W=F)" /> is 2 free parameters (so total is{' '}
                  <MathFormula tex="1 + 2 + 2 + 4 + 2 = 11" /> parameters, or 10 if <MathFormula tex="P(L=T\mid W=F)" />{' '}
                  is fixed at 0; notice the SVG highlights how sparse local CPTs stay tiny vs. 31!).
                </li>
              </ol>
              <Callout kind="invariant" title="Local Markov Property">
                Every node <MathFormula tex="X_i" /> in a Bayesian Network is conditionally independent of all its
                non-descendants given its immediate parents <MathFormula tex="\mathrm{Parents}(X_i)" />.
              </Callout>
            </>
          ),
        },
        {
          id: 'bn-worked-joint-calc',
          title: 'Worked Example: Computing P(C=T, S=F, R=T, W=T, L=T) by Hand',
          subtitle: 'Multiply one entry from each node’s local CPT — zero exponential table lookups required.',
          tag: 'Worked Example',
          takeaway: 'Any single full-world probability is evaluated in O(n) multiplications by looking up each variable conditioned on its parents.',
          visual: (
            <Derivation
              title="Step-by-Step Joint Probability Evaluation"
              revealAllByDefault={false}
              steps={[
                {
                  label: 'Write the DAG factorization',
                  tex: 'P(C, S, R, W, L) = P(C)\\,P(S \\mid C)\\,P(R \\mid C)\\,P(W \\mid S, R)\\,P(L \\mid W)',
                  note: 'Here C=Cloudy, S=Sprinkler, R=Rain, W=WetGrass, L=Slippery.',
                },
                {
                  label: 'Plug in root & parent-conditioned priors (C=T, S=F, R=T)',
                  tex: 'P(C{=}T)=0.50,\\quad P(S{=}F\\mid C{=}T)=1 - 0.10 = 0.90,\\quad P(R{=}T\\mid C{=}T)=0.80',
                  note: 'Notice P(S=F | C=T) = 0.90 because cloudy weather makes automatic sprinklers unlikely (0.10).',
                },
                {
                  label: 'Plug in collider & leaf CPTs (W=T, L=T)',
                  tex: 'P(W{=}T \\mid S{=}F, R{=}T) = 0.90,\\quad P(L{=}T \\mid W{=}T) = 0.80',
                  note: 'Rain alone wets the grass with probability 0.90; wet grass makes the path slippery with probability 0.80.',
                },
                {
                  label: 'Multiply all 5 local factors',
                  tex: 'P(T, F, T, T, T) = 0.50 \\times 0.90 \\times 0.80 \\times 0.90 \\times 0.80 = 0.2592',
                  note: 'Exact joint probability for this single world assignment is 25.92% in 4 multiplications!',
                },
              ]}
            />
          ),
          terms: ['CPT lookup', 'chain rule factorization'],
          notes: (
            <>
              <p>
                Walk through the four steps on the canvas using the Next button. Notice why we never needed to store
                a 32-entry table: evaluating <MathFormula tex="P(C{=}T, S{=}F, R{=}T, W{=}T, L{=}T)" /> only touches
                one row in each of the 5 small local CPTs.
              </p>
              <p>
                <strong>What if we want a marginal or conditional query</strong> like{' '}
                <MathFormula tex="P(R=T \mid W=T)" /> where <MathFormula tex="C, S, L" /> are unobserved? We sum over
                the hidden variables — and in Topic 9.2 we will see how <em>Variable Elimination</em> does that sum
                efficiently without enumerating all <MathFormula tex="2^n" /> worlds.
              </p>
            </>
          ),
        },
        {
          id: 'bn-check-1',
          title: 'Retrieval Check: Parameter Scaling in Sparse DAGs',
          subtitle: 'Verify the exact parameter savings of parent-bounded Bayesian Networks.',
          tag: 'Check Question',
          visual: (
            <CheckQuestion
              prompt="Suppose a diagnostic Bayesian Network has n = 20 binary variables, and every node has at most k = 2 parents. Roughly how many free parameters does the entire network store compared to a full joint distribution?"
              scenario="n = 20 boolean nodes · max in-degree k = 2 · binary values {T, F}"
              options={[
                { id: 'a', label: 'About 2²⁰ ≈ 1,048,575 parameters (same as full joint)' },
                { id: 'b', label: 'At most 20 × 2² = 80 parameters (versus 1,048,575 in the full joint)' },
                { id: 'c', label: 'Exactly 20 parameters (one prior per variable)' },
                { id: 'd', label: 'About 20² = 400 parameters' },
              ]}
              correctId="b"
              explanation="Each binary node with k parents stores 2^k independent probabilities P(X_i=T | parents). With k ≤ 2 and n = 20, the total is at most 20 × 4 = 80 parameters, versus 2^20 − 1 = 1,048,575 for a flat joint table!"
            />
          ),
          terms: ['bounded in-degree', 'parameter complexity'],
          notes: (
            <p>
              Bounded parent fan-in (<MathFormula tex="k \ll n" />) is the single biggest reason Bayesian Networks
              scale to thousands of variables in medical diagnosis, fault trees, and probabilistic databases.
            </p>
          ),
        },
      ],
    },
    {
      id: 'd-separation-trails',
      number: '9.1.2',
      title: 'd-Separation: Chains, Forks & Explaining-Away Colliders',
      depth: 'mechanism',
      summary:
        'Read every conditional independence statement directly from the DAG topology using active vs. blocked triples and the Bayes Ball algorithm.',
      prerequisites: ['Section 9.1.1 (DAG Factorization)'],
      terms: ['d-separation', 'active trail', 'chain', 'fork', 'collider', 'explaining away', 'Bayes Ball'],
      slides: [
        {
          id: 'dsep-three-triples',
          title: 'The Three Building Blocks of Dependence Flow',
          subtitle: 'Every undirected path in a DAG is a sequence of Chains, Forks, and Colliders — and colliders invert the blocking rule!',
          tag: 'Core Mechanism',
          takeaway: 'Chains (A→B→C) and Forks (A←B→C) are blocked when middle node B is observed; Colliders (A→B←C) are blocked by default and OPEN when B or any descendant of B is observed.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.6rem' }}>
              <DsepMotifsSvg />
              <div
                className="panel-box"
                style={{
                  borderLeft: '3px solid var(--accent)',
                  padding: '0.5rem 0.8rem',
                  fontSize: '0.82rem',
                  color: 'var(--text-secondary)',
                }}
              >
                <strong style={{ color: 'var(--accent)' }}>Definition — d-Separation:</strong> Nodes{' '}
                <MathFormula tex="X" /> and <MathFormula tex="Y" /> are <strong>d-separated</strong> given observed set{' '}
                <MathFormula tex="E" /> (written <MathFormula tex="X \perp Y \mid E" />) iff <strong>every</strong>{' '}
                undirected path between <MathFormula tex="X" /> and <MathFormula tex="Y" /> contains at least one{' '}
                <strong>blocked triple</strong>. One single unblocked (active) path is enough for dependence to leak!
              </div>
            </div>
          ),
          terms: ['d-separation', 'chain', 'fork', 'collider'],
          notes: (
            <>
              <p>
                Beginners often assume that conditioning on more variables always makes things <em>more</em>{' '}
                independent. The three triples above show why that intuition fails dramatically:
              </p>
              <ul>
                <li>
                  <strong>1. Chain (<MathFormula tex="A \to B \to C" />):</strong> Knowing <MathFormula tex="A" />{' '}
                  helps predict <MathFormula tex="B" />, which predicts <MathFormula tex="C" />. Once{' '}
                  <MathFormula tex="B" /> is observed, <MathFormula tex="C" />’s direct parent is fixed, blocking{' '}
                  <MathFormula tex="A" />.
                </li>
                <li>
                  <strong>2. Fork (<MathFormula tex="A \leftarrow B \to C" />):</strong> Common cause{' '}
                  <MathFormula tex="B" /> makes <MathFormula tex="A" /> and <MathFormula tex="C" /> rise and fall
                  together (e.g., Cloudy suppresses Sprinkler and boosts Rain). Conditioning on <MathFormula tex="B" />{' '}
                  fixes the common cause, blocking the spurious correlation!
                </li>
                <li>
                  <strong>3. Collider (<MathFormula tex="A \to B \leftarrow C" />):</strong> Two independent causes meet at
                  a shared effect. Before seeing <MathFormula tex="B" />, learning <MathFormula tex="A" /> tells you
                  nothing about <MathFormula tex="C" />. But the instant you observe <MathFormula tex="B" /> (or{' '}
                  <strong>any descendant</strong> of <MathFormula tex="B" />!), <MathFormula tex="A" /> and{' '}
                  <MathFormula tex="C" /> become coupled — this is <strong>explaining away</strong>!
                </li>
              </ul>
            </>
          ),
        },
        {
          id: 'explaining-away-trace',
          title: 'Step-by-Step Trace: Explaining Away in Action',
          subtitle: 'Watch P(Rain=T) surge when WetGrass=T is seen, then drop by half when Sprinkler=T explains the grass.',
          tag: 'Numerical Trace',
          takeaway: 'In collider S → W ← R, observing W=T creates a negative correlation between S and R: confirming one cause lowers the posterior probability of the competing cause.',
          visual: (
            <StateTrace
              title="Posterior Belief Evolution Under Collider Conditioning (C unobserved)"
              columns={['Evidence Set E', 'Posterior P(Rain = T | E)', 'd-Separation Status']}
              steps={[
                {
                  label: 'Prior (E = ∅)',
                  status: 'normal',
                  summary: 'With no observations, Sprinkler and Rain are only linked through the open fork S ← C → R.',
                  state: {
                    'Observed Nodes': '∅ (none)',
                    'P(Rain = T)': '0.5000 (50.0%)',
                    'P(Sprinkler = T)': '0.3000 (30.0%)',
                    'Collider S → W ← R': 'CLOSED (W & L unobserved)',
                  },
                },
                {
                  label: 'Observe WetGrass = T',
                  status: 'ok',
                  summary: 'Grass is wet! Since Rain wets grass more often when Cloudy, P(Rain=T) jumps from 50% to 70.8%.',
                  state: {
                    'Observed Nodes': '{W = True}',
                    'P(Rain = T)': '0.7080 (70.8%)',
                    'P(Sprinkler = T)': '0.4298 (43.0%)',
                    'Collider S → W ← R': 'OPENED! (W observed)',
                  },
                },
                {
                  label: 'Also Observe Sprinkler = T',
                  status: 'fault',
                  summary: 'You look outside and see the sprinkler running! Sprinkler explains away the wet grass, cutting P(Rain=T) sharply.',
                  state: {
                    'Observed Nodes': '{W = True, S = True}',
                    'P(Rain = T)': '0.3204 (32.0%)',
                    'P(Sprinkler = T)': '1.0000 (100.0%)',
                    'Collider S → W ← R': 'ACTIVE Explaining Away',
                  },
                },
                {
                  label: 'What if Cloudy = T too?',
                  status: 'normal',
                  summary: 'Observing C=T blocks the fork S ← C → R, leaving ONLY the collider path S → W ← R active; P(Rain=T | C=T, W=T, S=T) = 0.815.',
                  state: {
                    'Observed Nodes': '{C = T, W = T, S = T}',
                    'P(Rain = T)': '0.8148 (81.5%)',
                    'P(Sprinkler = T)': '1.0000 (100.0%)',
                    'Collider S → W ← R': 'Sole active trail (C=T blocks fork)',
                  },
                },
              ]}
            />
          ),
          terms: ['explaining away', 'posterior update', 'Berkson paradox'],
          notes: (
            <>
              <p>
                Step through this trace carefully! In Step 2, seeing <MathFormula tex="W=T" /> raises both{' '}
                <MathFormula tex="P(R=T)" /> and <MathFormula tex="P(S=T)" /> because both can cause wet grass.
              </p>
              <p>
                In Step 3, we learn <MathFormula tex="S=T" />. Because the collider <MathFormula tex="S \to W \leftarrow R" />{' '}
                is open, the sprinkler now accounts for why <MathFormula tex="W=T" /> happened, so{' '}
                <MathFormula tex="P(R=T)" /> drops from <strong>70.8%</strong> all the way down to{' '}
                <strong>32.0%</strong>! (In statistics, conditioning on a shared collider is also called{' '}
                <strong>Berkson’s bias</strong> — e.g., seeing a spurious negative correlation between talent and
                hard work among admitted students when admission depends on both.)
              </p>
            </>
          ),
        },
        {
          id: 'bayes-ball-algorithm',
          title: 'Bayes Ball: Linear-Time d-Separation Checking',
          subtitle: 'Avoid enumerating exponentially many paths by propagating reachability with direction state.',
          tag: 'Algorithm Internals',
          takeaway: 'Bayes Ball decides X ⊥ Y | E in O(|V| + |E|) time by tracking whether a ball enters each node from a child or from a parent.',
          visual: (
            <CodeWalkthrough
              title="Bayes Ball Reachability Algorithm"
              filename="bayes_ball.py"
              language="python"
              code={BAYES_BALL_CODE}
              steps={[
                {
                  title: 'Precompute observed ancestors',
                  lines: [2, 3, 4, 5, 6, 7, 8, 9, 10],
                  tag: 'Collider rule',
                  explanation:
                    'Any node that is observed OR has an observed descendant will allow a collider to open. Walking parents upward from observed nodes marks has_obs_desc in O(|V| + |E|).',
                },
                {
                  title: 'Track (node, from_child) direction state',
                  lines: [13, 14, 15, 16, 17, 18, 19, 20],
                  tag: 'Visited set',
                  explanation:
                    'A node behaves differently depending on whether the ball arrived from a child (tail/fork) or a parent (head/chain/collider). Storing (node, from_child) prevents revisiting states while allowing U-turns at colliders.',
                },
                {
                  title: 'Unobserved node passes ball through chains & forks',
                  lines: [22, 23, 24, 25, 26],
                  tag: 'Chain & Fork',
                  explanation:
                    'Arriving from a child into an unobserved node lets the ball continue upward to parents (chain) or bounce to sibling children (fork). If observed, both are blocked!',
                },
                {
                  title: 'Parent-entry opens collider iff in has_obs_desc',
                  lines: [27, 28, 29, 30, 31, 32, 33, 34],
                  tag: 'Collider bounce',
                  explanation:
                    'Arriving from a parent into node v continues down to children if v is unobserved, AND bounces back up to other parents (through the collider!) if v is in has_obs_desc.',
                },
              ]}
            />
          ),
          terms: ['Bayes Ball', 'O(|V| + |E|)', 'has_obs_desc'],
          notes: (
            <>
              <p>
                A DAG can have exponentially many undirected paths between <MathFormula tex="X" /> and{' '}
                <MathFormula tex="Y" />. Naive path enumeration blows up on dense graphs, whereas{' '}
                <strong>Bayes Ball</strong> (Shachter, 1998) runs a directed-state BFS in strict{' '}
                <MathFormula tex="O(|V| + |E|)" /> time.
              </p>
              <Callout kind="pitfall" title="Forgetting Descendants of Colliders">
                The most common exam and engineering mistake is assuming <MathFormula tex="A \to B \leftarrow C" />{' '}
                stays blocked when <MathFormula tex="B" /> itself is unobserved. If a downstream sensor{' '}
                <MathFormula tex="D" /> (<MathFormula tex="B \to D" />) is observed — like observing{' '}
                <em>Slippery</em> without observing <em>WetGrass</em> — <MathFormula tex="D" /> partially reveals{' '}
                <MathFormula tex="B" /> and still opens the collider!
              </Callout>
            </>
          ),
        },
        {
          id: 'dsep-check-2',
          title: 'Retrieval Check: Descendant of a Collider',
          subtitle: 'Test the exact rule that trips up practitioners on real causal graphs.',
          tag: 'Check Question',
          visual: (
            <CheckQuestion
              prompt="In our 5-node DAG (S ← C → R, S → W ← R, W → L), suppose we observe Cloudy = True AND Slippery = True (while W is unobserved). Are Sprinkler (S) and Rain (R) d-separated?"
              scenario="Observed set E = {Cloudy = True, Slippery = True}"
              options={[
                { id: 'a', label: 'Yes — Cloudy blocks the fork and W itself is unobserved' },
                { id: 'b', label: 'Yes — because L is downstream of W, information cannot travel backward' },
                { id: 'c', label: 'No — observing Cloudy blocks the fork, but observing Slippery (a descendant of W) opens the collider S → W ← R' },
                { id: 'd', label: 'No — because observing Cloudy opens the fork S ← C → R' },
              ]}
              correctId="c"
              explanation="Observing Cloudy blocks the fork S ← C → R. However, Slippery (L) is a descendant of the collider W (S → W ← R, with W → L). Because L is observed, W has an observed descendant, which opens the collider S → W ← R and couples S and R!"
            />
          ),
          terms: ['descendant rule', 'collider activation'],
          notes: (
            <p>
              You can verify this exact case interactively in the Chapter 9 Lab (Topic 9.2) using the{' '}
              <strong>Descendant Opens Collider</strong> preset!
            </p>
          ),
        },
      ],
    },
  ],
};
